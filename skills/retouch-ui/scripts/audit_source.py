#!/usr/bin/env python3
"""Inspect selected web UI source patterns. This is not a browser or WCAG audit."""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

EXTENSIONS = {'.html', '.htm', '.css', '.js', '.mjs', '.jsx', '.ts', '.tsx', '.vue', '.svelte'}
SKIP_DIRS = {'.git', '.next', '.cache', 'node_modules', 'vendor', 'dist', 'build', 'coverage', '__pycache__'}
LIMITATIONS = [
    'Source heuristics only; findings require contextual review and may be false positives.',
    'Does not render pages, evaluate computed contrast, measure layout, or operate controls.',
    'Cannot establish WCAG conformance, keyboard accessibility, screen-reader behavior, or performance.',
    'JSX, templates, generated markup, dynamic labels, imports, and CSS cascade are not fully resolved.',
    'Swift, Dart, Kotlin, native layouts, and platform SDK behavior are not analyzed by this web-source helper.',
    'Absence of a finding does not imply a requirement is satisfied.',
]


class DocumentInspector(HTMLParser):
    def __init__(self, add):
        super().__init__(convert_charrefs=True)
        self.add = add
        self.labels = set()
        self.label_depth = 0
        self.inputs = []
        self.buttons = []
        self.current_buttons = []

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        line = self.getpos()[0]
        if tag == 'label':
            self.label_depth += 1
            if attrs.get('for'):
                self.labels.add(attrs['for'])
        if tag == 'html' and not attrs.get('lang'):
            self.add('document-language', 'warning', line, 'Add a valid lang attribute to the document root.')
        if tag == 'img':
            if 'alt' not in attrs:
                self.add('image-alt', 'warning', line, 'Image has no alt attribute; decide descriptive text or alt="" for decoration.')
            if 'width' not in attrs or 'height' not in attrs:
                self.add('image-space', 'info', line, 'Check that image space is reserved using dimensions, aspect-ratio, or equivalent CSS.')
            for button in self.current_buttons:
                button['text'] += attrs.get('alt') or ''
        if tag in {'input', 'textarea', 'select'}:
            kind = attrs.get('type', 'text').lower()
            if kind not in {'hidden', 'submit', 'reset', 'button', 'image'}:
                self.inputs.append((attrs, line, self.label_depth > 0))
            if tag == 'input' and kind == 'image' and not attrs.get('alt'):
                self.add('image-button-name', 'warning', line, 'Image input needs an accessible name, normally an alt attribute.')
        if tag == 'button':
            item = {'attrs': attrs, 'line': line, 'text': ''}
            self.buttons.append(item)
            self.current_buttons.append(item)
        try:
            if int(attrs.get('tabindex', '0')) > 0:
                self.add('positive-tabindex', 'warning', line, 'Positive tabindex can break the natural focus order; use DOM order and 0/-1.')
        except (ValueError, TypeError):
            pass
        if 'onclick' in attrs and tag not in {'button', 'a', 'input', 'select', 'textarea', 'summary'}:
            self.add('clickable-noncontrol', 'warning', line, 'Check keyboard semantics and behavior; a native control is usually simpler.')
        if attrs.get('role') == 'button' and tag != 'button':
            self.add('custom-button', 'info', line, 'Verify focusability and Enter/Space handling for this custom button.')

    def handle_startendtag(self, tag, attributes):
        self.handle_starttag(tag, attributes)
        if tag in {'label', 'button'}:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        if tag == 'label':
            self.label_depth = max(0, self.label_depth - 1)
        if tag == 'button' and self.current_buttons:
            self.current_buttons.pop()

    def handle_data(self, text):
        for button in self.current_buttons:
            button['text'] += text

    def finish(self):
        for attrs, line, wrapped in self.inputs:
            named = (attrs.get('aria-label') or attrs.get('aria-labelledby') or
                     attrs.get('title') or wrapped or attrs.get('id') in self.labels)
            if not named:
                self.add('field-label', 'warning', line, 'No static label relationship found; verify a visible label and accessible name.')
        for button in self.buttons:
            attrs = button['attrs']
            named = button['text'].strip() or attrs.get('aria-label') or attrs.get('aria-labelledby') or attrs.get('title')
            if not named:
                self.add('button-name', 'warning', button['line'], 'No static button name found; verify an accessible name, including dynamic or SVG naming.')


def sources(root, max_bytes):
    skipped = []
    if root.is_file():
        candidates = [root]
    else:
        candidates = []
        for base, dirs, files in os.walk(root, followlinks=False):
            dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS and not Path(base, d).is_symlink())
            candidates.extend(Path(base, name) for name in sorted(files))
    selected = []
    for path in candidates:
        if path.suffix.lower() not in EXTENSIONS:
            continue
        if path.is_symlink():
            skipped.append({'path': str(path), 'reason': 'symlink'})
            continue
        try:
            if path.stat().st_size > max_bytes:
                skipped.append({'path': str(path), 'reason': 'over_size_limit'})
            else:
                selected.append(path)
        except OSError as error:
            skipped.append({'path': str(path), 'reason': type(error).__name__})
    return selected, skipped


def inspect(root, max_bytes):
    findings = []
    paths, skipped = sources(root, max_bytes)
    inspected = []
    motion_paths = []
    reduced_motion_found = False
    for path in paths:
        name = str(path.relative_to(root)) if root.is_dir() else path.name
        try:
            text = path.read_text(encoding='utf-8')
        except (OSError, UnicodeError) as error:
            skipped.append({'path': str(path), 'reason': type(error).__name__})
            continue
        inspected.append(name)
        def add(rule, severity, line, message):
            findings.append({'rule': rule, 'severity': severity, 'file': name,
                             'line': line, 'message': message, 'status': 'needs_manual_review'})
        if path.suffix.lower() in {'.html', '.htm'}:
            parser = DocumentInspector(add)
            parser.feed(text)
            parser.close()
            parser.finish()
        patterns = [
            ('transition-all', 'warning', r'\btransition\s*:\s*all\b',
             'Transition explicit properties so unrelated layout changes do not animate.'),
            ('focus-removal', 'warning', r'\boutline\s*:\s*(?:none|0)(?:\s*[;}])',
             'Verify an equally visible focus replacement; source inspection cannot evaluate the cascade.'),
            ('continuous-animation', 'info', r'\banimation(?:-iteration-count)?\s*:[^;}]*\binfinite\b',
             'Verify purpose, pause behavior, offscreen suspension, and reduced-motion handling.'),
        ]
        for rule, severity, pattern, message in patterns:
            for match in re.finditer(pattern, text, re.I):
                add(rule, severity, text.count('\n', 0, match.start()) + 1, message)
        if re.search(r'prefers-reduced-motion', text):
            reduced_motion_found = True
        if re.search(r'@keyframes\b|requestAnimationFrame\s*\(|\.animate\s*\(|scroll-behavior\s*:\s*smooth', text):
            motion_paths.append(name)
    if motion_paths and not reduced_motion_found:
        findings.append({
            'rule': 'motion-preference-review', 'severity': 'warning', 'file': None, 'line': None,
            'message': 'Motion code found, but no prefers-reduced-motion text in scanned files. Inspect imports and runtime behavior.',
            'files': motion_paths, 'status': 'needs_manual_review',
        })
    counts = Counter(item['severity'] for item in findings)
    return {
        'tool': 'retouch-ui-source-review', 'version': 1,
        'scope': str(root), 'status': ('no_supported_files' if not inspected else
                                     'review_required' if findings else 'no_findings_in_selected_checks'),
        'summary': {'files_inspected': len(inspected), 'files_skipped': len(skipped),
                    'warnings': counts['warning'], 'information': counts['info']},
        'inspected_files': inspected, 'skipped_files': skipped, 'findings': findings,
        'limitations': LIMITATIONS,
        'manual_next_steps': [
            'Render representative screens in light/dark themes and narrow/wide viewports.',
            'Operate controls with keyboard and touch; inspect focus, labels, and status announcements.',
            'Test errors, retry, undo, reduced motion, persistence, and unsupported API fallbacks.',
            'Measure actual performance and contrast before making claims.',
        ],
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('path', type=Path, help='Source file or directory to inspect')
    parser.add_argument('--format', choices=['json', 'text'], default='json')
    parser.add_argument('--max-file-bytes', type=int, default=1_000_000)
    parser.add_argument('--fail-on-warning', action='store_true', help='Exit 1 when source warnings exist; this is not a conformance gate')
    args = parser.parse_args()
    root = args.path.expanduser().resolve()
    if not root.exists():
        parser.error(f'Path does not exist: {root}')
    if args.max_file_bytes < 1:
        parser.error('--max-file-bytes must be positive')
    report = inspect(root, args.max_file_bytes)
    if args.format == 'json':
        print(json.dumps(report, indent=2, ensure_ascii=False))
    else:
        print(f"{report['tool']}: {report['status']}")
        print(json.dumps(report['summary']))
        for item in report['findings']:
            location = f"{item['file'] or '(project)'}:{item['line'] or '-'}"
            print(f"{item['severity'].upper()} {location} [{item['rule']}] {item['message']}")
        print('LIMIT: source heuristics only; run browser and assistive-technology checks separately.')
    return 1 if args.fail_on_warning and report['summary']['warnings'] else 0


if __name__ == '__main__':
    sys.exit(main())
