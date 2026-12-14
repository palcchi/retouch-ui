import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { people } from '../data';

export function CustomSelect() {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null), popup = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(people[0].id);
  const [open, setOpen] = useState(false), [empty, setEmpty] = useState(false), [active, setActive] = useState(0);
  const [position, setPosition] = useState<CSSProperties>({});
  const query = useRef(''), timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const choices = empty ? [] : people;
  const enabled = choices.map((person, index) => person.disabled ? -1 : index).filter(index => index >= 0);
  const person = people.find(item => item.id === selected)!;

  function close() { setOpen(false); clearTimeout(timer.current); query.current = ''; }
  function reveal() {
    if (open) return;
    setActive(choices.findIndex(item => item.id === selected && !item.disabled));
    setOpen(true);
  }
  function focusTrigger() { trigger.current?.focus({ preventScroll: true }); }
  function commit(index: number) {
    const next = choices[index];
    if (!next || next.disabled) return;
    setSelected(next.id); close();
  }
  function reset() { close(); setEmpty(false); setSelected(people[0].id); setActive(0); focusTrigger(); }

  useEffect(() => () => clearTimeout(timer.current), []);
  useLayoutEffect(() => {
    if (!open || !popup.current || !trigger.current) return;
    const element = popup.current;
    try { element.showPopover?.(); } catch { /* Fixed-position fallback remains usable. */ }
    const place = () => {
      const viewport = window.visualViewport;
      const width = viewport?.width ?? innerWidth, height = viewport?.height ?? innerHeight;
      const left = viewport?.offsetLeft ?? 0, top = viewport?.offsetTop ?? 0;
      const anchor = trigger.current!.getBoundingClientRect();
      const narrow = width <= 520 || matchMedia('(pointer:coarse)').matches;
      const popupWidth = Math.max(0, Math.min(narrow ? width - 24 : Math.max(anchor.width, 300), width - 24));
      const maxHeight = Math.max(0, height - 24);
      // Measure at the available width so wrapped copy stays inside the viewport.
      element.style.width = popupWidth + 'px'; element.style.maxHeight = maxHeight + 'px';
      const measured = Math.min(element.getBoundingClientRect().height || element.scrollHeight, maxHeight);
      setPosition({
        width: popupWidth, maxHeight,
        left: narrow ? left + 12 : Math.max(left + 12, Math.min(anchor.left, left + width - popupWidth - 12)),
        top: narrow ? Math.max(top + 12, top + height - measured - 12)
          : anchor.bottom + measured + 8 <= top + height - 12 ? anchor.bottom + 8 : Math.max(top + 12, anchor.top - measured - 8)
      });
    };
    const outside = (event: PointerEvent) => {
      if (!element.contains(event.target as Node) && !trigger.current?.contains(event.target as Node)) close();
    };
    place();
    addEventListener('resize', place); addEventListener('scroll', place, true);
    window.visualViewport?.addEventListener('resize', place); window.visualViewport?.addEventListener('scroll', place);
    document.addEventListener('pointerdown', outside);
    return () => {
      try { element.hidePopover?.(); } catch { /* Already dismissed. */ }
      removeEventListener('resize', place); removeEventListener('scroll', place, true);
      window.visualViewport?.removeEventListener('resize', place); window.visualViewport?.removeEventListener('scroll', place);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open, empty]);
  useEffect(() => {
    if (open) document.getElementById(id + '-option-' + active)?.scrollIntoView({ block: 'nearest' });
  }, [active, open, id]);

  function keydown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'Escape') {
      if (open) { event.preventDefault(); event.stopPropagation(); close(); }
      return;
    }
    if (event.key === 'Tab') { if (open) commit(active); close(); return; }
    if (['Enter', ' '].includes(event.key)) { event.preventDefault(); if (open) commit(active); else reveal(); return; }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault(); reveal(); if (!enabled.length) return;
      let index = enabled.indexOf(open ? active : choices.findIndex(item => item.id === selected));
      if (event.key === 'Home') index = 0;
      else if (event.key === 'End') index = enabled.length - 1;
      else if (open) index = Math.max(0, Math.min(enabled.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1)));
      setActive(enabled[Math.max(0, index)]); return;
    }
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault(); reveal(); clearTimeout(timer.current);
      query.current += event.key.toLowerCase(); timer.current = setTimeout(() => { query.current = ''; }, 650);
      const repeated = [...query.current].every(letter => letter === query.current[0]);
      const needle = repeated ? query.current[0] : query.current;
      const current = open ? active : choices.findIndex(item => item.id === selected);
      const start = repeated ? enabled.indexOf(current) + 1 : 0;
      for (let step = 0; step < enabled.length; step++) {
        const index = enabled[(start + step) % enabled.length];
        if (choices[index].name.toLowerCase().startsWith(needle)) { setActive(index); break; }
      }
    }
  }

  return <section className="cs-widget mx-auto grid w-full max-w-[480px] gap-[15px] text-ink" aria-label="Task assignment">
    <div className="cs-project flex items-center gap-3">
      <span className="cs-project-mark grid size-11 shrink-0 place-items-center rounded-[13px] border border-line bg-soft" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 7h16v13H4zM8 3h8v4H8zM4 12h16" /></svg></span>
      <div><span className="cs-overline">IN THE STUDIO</span><h2>Website refresh</h2></div>
      <span className="cs-project-count">04 / 08</span>
    </div>
    <div className="cs-progress" aria-hidden="true"><span /></div>
    <div className="cs-field relative grid gap-[9px]">
      <span className="cs-label" id={id + '-label'}>Assign to</span>
      <button ref={trigger} type="button" className="cs-trigger flex min-h-[68px] w-full items-center gap-[11px] rounded-[15px] border border-line bg-surface px-[14px] py-3 text-left hover:bg-[var(--surface-2)] aria-expanded:border-ink" role="combobox" aria-haspopup="listbox"
        aria-labelledby={id + '-label ' + id + '-value'} aria-expanded={open}
        aria-controls={open ? id + '-list' : undefined}
        aria-activedescendant={open && choices[active] ? id + '-option-' + active : undefined}
        aria-describedby={id + '-help'} onClick={() => open ? close() : reveal()} onKeyDown={keydown}
        onBlur={event => { if (!popup.current?.contains(event.relatedTarget)) close(); }}>
        <span className="cs-person grid size-9 shrink-0 place-items-center rounded-full text-[11px] font-semibold" style={{ background: person.color }} aria-hidden="true">{person.initials}</span>
        <span><strong id={id + '-value'}>{person.name}</strong><small>{person.role}</small></span>
        <svg className="cs-chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 8 4 4 4-4" /></svg>
      </button>
      {open && <div ref={popup} className="cs-popup" popover="manual" style={position}>
        <div className="cs-popup-heading"><span>Choose an assignee</span><button type="button" tabIndex={-1} aria-label="Close assignee choices" onClick={() => { close(); focusTrigger(); }}>×</button></div>
        <ul id={id + '-list'} role="listbox" aria-labelledby={id + '-label'}>
          {choices.map((item, index) => <li key={item.id} id={id + '-option-' + index} role="option"
            aria-selected={selected === item.id} aria-disabled={item.disabled} data-active={index === active}
            onPointerDown={event => event.preventDefault()}
            onPointerMove={event => { if (event.pointerType === 'mouse' && !item.disabled) setActive(index); }}
            onClick={() => { commit(index); focusTrigger(); }}>
            <span className="cs-person grid size-9 shrink-0 place-items-center rounded-full text-[11px] font-semibold" style={{ background: item.color }} aria-hidden="true">{item.initials}</span>
            <span><strong>{item.name}</strong><small>{item.role}</small></span>
            <span className="cs-check" aria-hidden="true">{selected === item.id ? '✓' : ''}</span>
          </li>)}
        </ul>
        {empty && <p className="cs-empty-message">No one is available right now. Your current assignment is kept.</p>}
        <div className="cs-popup-footer"><span>Type a name to jump to it</span><kbd>Esc</kbd></div>
      </div>}
    </div>
    <p className="cs-help" id={id + '-help'}>One owner. A clear next step.</p>
    <div className="cs-assignment flex items-start gap-2 border-y border-line py-[13px] text-xs leading-normal"><span className="cs-assignment-dot" aria-hidden="true" />
      <span role="status">{empty ? 'No available people. The existing assignment is preserved.' : person.name.split(' ')[0] + ' owns the next design review.'}</span>
    </div>
    <div className="cs-example-controls flex flex-wrap items-center justify-between gap-3">
      <label><input type="checkbox" checked={empty} onChange={event => { close(); setEmpty(event.target.checked); }} />Preview an unavailable team</label>
      <button type="button" onClick={reset}>Reset</button>
    </div>
  </section>;
}
