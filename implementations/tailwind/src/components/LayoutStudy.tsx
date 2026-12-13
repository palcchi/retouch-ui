import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { initialTasks } from '../data';
import { motionAllowed } from '../useTheme';

export function LayoutStudy() {
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [tasks, setTasks] = useState(initialTasks);
  const items = useRef(new Map<string, HTMLLIElement>());
  const before = useRef(new Map<string, DOMRect>());
  const animations = useRef<Animation[]>([]);
  function arrange(next: 'grid' | 'list') {
    if (next === layout) return;
    animations.current.forEach(animation => animation.cancel());
    before.current = new Map([...items.current].map(([id, element]) => [id, element.getBoundingClientRect()]));
    setLayout(next);
  }
  useLayoutEffect(() => {
    if (!motionAllowed()) { before.current.clear(); return; }
    animations.current = [...items.current].flatMap(([id, element]) => {
      const previous = before.current.get(id); if (!previous || !element.animate) return [];
      const next = element.getBoundingClientRect();
      return [element.animate([{ transform: `translate(${previous.left - next.left}px, ${previous.top - next.top}px)` }, { transform: 'translate(0, 0)' }], { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' })];
    });
    before.current.clear();
  }, [layout]);
  useEffect(() => { const media = matchMedia('(prefers-reduced-motion: reduce)'); const stop = () => { if (media.matches) animations.current.forEach(animation => animation.cancel()); }; media.addEventListener('change', stop); return () => { animations.current.forEach(animation => animation.cancel()); media.removeEventListener('change', stop); }; }, []);
  const done = tasks.filter(task => task.done).length;
  return <section className="specimen w-full max-w-[580px] rounded-[28px] border border-line bg-surface p-7 shadow-panel max-sm:rounded-[23px] max-sm:p-[21px] layout-specimen" aria-label="Task layout study"><div className="specimen-heading mb-6 flex items-center justify-between gap-4 max-sm:gap-2"><span className="eyebrow text-[9px] font-semibold uppercase tracking-[.12em] text-muted">The next small things</span><div className="segmented" aria-label="Task arrangement">{(['grid', 'list'] as const).map(value => <button type="button" key={value} aria-pressed={layout === value} onClick={() => arrange(value)}>{value === 'grid' ? '▦ Grid' : '☷ List'}</button>)}</div></div>
    <div className="section-heading flex items-center justify-between gap-4"><div><h2>A little progress.</h2><p>Four thoughtful details. One shared workspace.</p></div><output className="count-mark" aria-label={`${done} of 4 tasks complete`}>{done}<span>/4</span></output></div>
    <ul className="task-collection" data-layout={layout}>{tasks.map(task => <li key={task.id} ref={element => { if (element) items.current.set(task.id, element); else items.current.delete(task.id); }} className="task-card flex min-w-0 flex-col gap-[14px] rounded-2xl border border-line p-[13px] max-sm:p-[10px]" data-done={task.done}>
      <span className={'task-art ' + task.color} aria-hidden="true">{task.label === 'Type' ? 'Aa' : task.label === 'Flow' ? '↗' : task.label === 'Care' ? '✳' : '↗'}</span><div className="task-copy min-w-0"><span className="eyebrow text-[9px] font-semibold uppercase tracking-[.12em] text-muted">{task.team}</span><label><input type="checkbox" checked={task.done} onChange={() => setTasks(current => current.map(item => item.id === task.id ? { ...item, done: !item.done } : item))} /><span>{task.title}</span></label><span className="task-caption">{task.done ? 'A good detail, done.' : 'Ready for your attention.'}</span></div>
    </li>)}</ul><p className="quiet-note mt-[18px] text-[10px] leading-[1.7] text-muted" role="status">{done} of 4 complete. Your selections stay with you in either view.</p>
  </section>;
}
