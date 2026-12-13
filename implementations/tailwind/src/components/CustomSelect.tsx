import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { people } from '../data';

export function CustomSelect() {
  const id = useId(), trigger = useRef<HTMLButtonElement>(null), popup = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(people[0].id), [open, setOpen] = useState(false), [empty, setEmpty] = useState(false), [active, setActive] = useState(0);
  const [position, setPosition] = useState<CSSProperties>({});
  const query = useRef(''), timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const choices = empty ? [] : people, enabled = choices.map((person, index) => person.disabled ? -1 : index).filter(index => index >= 0);
  const person = people.find(item => item.id === selected)!;
  function close() { setOpen(false); clearTimeout(timer.current); query.current = ''; }
  function reveal() { if (open) return; setActive(Math.max(0, choices.findIndex(item => item.id === selected))); setOpen(true); }
  function commit(index: number) { const next = choices[index]; if (!next || next.disabled) return; setSelected(next.id); close(); }
  useEffect(() => () => clearTimeout(timer.current), []);
  useLayoutEffect(() => {
    if (!open || !popup.current || !trigger.current) return;
    const element = popup.current;
    try { element.showPopover?.(); } catch { /* Fixed-position fallback remains usable. */ }
    const place = () => {
      const viewport = window.visualViewport, width = viewport?.width ?? innerWidth, height = viewport?.height ?? innerHeight, left = viewport?.offsetLeft ?? 0, top = viewport?.offsetTop ?? 0;
      const anchor = trigger.current!.getBoundingClientRect(), narrow = width < 600 || matchMedia('(pointer:coarse)').matches;
      const popupWidth = Math.max(0, Math.min(narrow ? width - 24 : Math.max(anchor.width, 300), width - 24));
      const maxHeight = Math.max(0, height - 24), measured = Math.min(element.scrollHeight, maxHeight);
      setPosition({ width: popupWidth, maxHeight, left: narrow ? left + 12 : Math.max(left + 12, Math.min(anchor.left, left + width - popupWidth - 12)), top: narrow ? top + height - measured - 12 : Math.max(top + 12, Math.min(anchor.bottom + 8, top + height - measured - 12)) });
    };
    const outside = (event: PointerEvent) => { if (!element.contains(event.target as Node) && !trigger.current?.contains(event.target as Node)) close(); };
    place(); addEventListener('resize', place); addEventListener('scroll', place, true); visualViewport?.addEventListener('resize', place); visualViewport?.addEventListener('scroll', place); document.addEventListener('pointerdown', outside);
    return () => { try { element.hidePopover?.(); } catch { /* Already dismissed. */ } removeEventListener('resize', place); removeEventListener('scroll', place, true); visualViewport?.removeEventListener('resize', place); visualViewport?.removeEventListener('scroll', place); document.removeEventListener('pointerdown', outside); };
  }, [open, empty]);
  useEffect(() => { if (open) document.getElementById(id + '-option-' + active)?.scrollIntoView({ block: 'nearest' }); }, [active, open, id]);
  function keydown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'Escape') { if (open) { event.preventDefault(); event.stopPropagation(); close(); } return; }
    if (event.key === 'Tab') { if (open) commit(active); close(); return; }
    if (['Enter', ' '].includes(event.key)) { event.preventDefault(); if (open) commit(active); else reveal(); return; }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault(); reveal(); if (!enabled.length) return;
      let index = enabled.indexOf(open ? active : Math.max(0, choices.findIndex(item => item.id === selected))); if (event.key === 'Home') index = 0; else if (event.key === 'End') index = enabled.length - 1; else if (open) index = Math.max(0, Math.min(enabled.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1)));
      setActive(enabled[Math.max(0, index)]); return;
    }
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault(); reveal(); clearTimeout(timer.current); query.current += event.key.toLowerCase(); timer.current = setTimeout(() => { query.current = ''; }, 650);
      const repeated = [...query.current].every(letter => letter === query.current[0]), needle = repeated ? query.current[0] : query.current, start = repeated ? enabled.indexOf(active) + 1 : 0;
      for (let step = 0; step < enabled.length; step++) { const index = enabled[(start + step) % enabled.length]; if (choices[index].name.toLowerCase().startsWith(needle)) { setActive(index); break; } }
    }
  }
  return <section className="specimen w-full max-w-[580px] rounded-[28px] border border-line bg-surface p-7 shadow-panel max-sm:rounded-[23px] max-sm:p-[21px] select-specimen" aria-label="Assign a review"><div className="specimen-heading mb-6 flex items-center justify-between gap-4 max-sm:gap-2"><span className="eyebrow text-[9px] font-semibold uppercase tracking-[.12em] text-muted">Make it a team effort</span><span className="subtle-chip">01 / Review</span></div><div className="review-art" aria-hidden="true"><span className="review-sheet"><i /><i /><i /></span><span className="review-dot">✳</span></div><div className="section-heading flex items-center justify-between gap-4"><div><h2>A second pair of eyes.</h2><p>Choose who takes the next design review.</p></div></div>
    <label className="field-label" id={id + '-label'}>Assign to</label><button ref={trigger} type="button" className="select-trigger flex w-full items-center gap-[11px] rounded-xl border border-line bg-surface p-3 text-left" role="combobox" aria-haspopup="listbox" aria-labelledby={id + '-label ' + id + '-value'} aria-expanded={open} aria-controls={open ? id + '-list' : undefined} aria-activedescendant={open && choices[active] ? id + '-option-' + active : undefined} aria-describedby={id + '-help'} onClick={() => open ? close() : reveal()} onKeyDown={keydown} onBlur={event => { if (!popup.current?.contains(event.relatedTarget)) close(); }}><span className={'avatar grid size-[34px] shrink-0 place-items-center rounded-full text-[10px] font-semibold ' + person.color} aria-hidden="true">{person.initials}</span><span className="person-copy grid flex-1 gap-[3px]"><strong id={id + '-value'}>{person.name}</strong><small>{person.role}</small></span><span aria-hidden="true">⌄</span></button>
    {open && <div ref={popup} className="select-popup" popover="manual" style={position}><div className="popup-heading flex items-center justify-between gap-3 px-[5px] pb-[6px] pl-[9px] text-[10px] text-muted"><span>Choose a teammate</span><button type="button" className="icon-button grid size-9 min-h-9 shrink-0 place-items-center rounded-full bg-soft text-xl max-sm:size-11 max-sm:min-h-11" aria-label="Close choices" onClick={() => { close(); trigger.current?.focus(); }}>×</button></div><ul id={id + '-list'} role="listbox" aria-labelledby={id + '-label'}>{choices.map((item, index) => <li key={item.id} id={id + '-option-' + index} role="option" aria-selected={selected === item.id} aria-disabled={item.disabled} data-active={index === active} onPointerDown={event => event.preventDefault()} onClick={() => { commit(index); trigger.current?.focus(); }}><span className={'avatar grid size-[34px] shrink-0 place-items-center rounded-full text-[10px] font-semibold ' + item.color} aria-hidden="true">{item.initials}</span><span className="person-copy grid flex-1 gap-[3px]"><strong>{item.name}</strong><small>{item.role}</small></span><span className="option-mark ml-3 text-sm" aria-hidden="true">{selected === item.id ? '✓' : item.disabled ? '—' : ''}</span></li>)}</ul>{empty && <p className="empty-state px-[10px] py-5 text-xs leading-[1.7] text-muted">No teammates are available. Your current assignment is kept.</p>}</div>}
    <p className="quiet-note mt-[18px] text-[10px] leading-[1.7] text-muted" id={id + '-help'}>↑ ↓ explore · Enter selects · Escape cancels</p><div className="assignment mt-4 flex items-center gap-2 border-t border-line py-[17px] text-[11px]"><span className="assignment-dot size-[6px] rounded-full bg-[#78a16c]" /><p role="status"><strong>{person.name.split(' ')[0]}</strong> owns the next review.</p></div><label className="check-option flex min-h-11 cursor-pointer items-center gap-[9px] text-[10px] text-muted"><input type="checkbox" checked={empty} onChange={event => { close(); setEmpty(event.target.checked); }} />Try an unavailable team</label>
  </section>;
}
