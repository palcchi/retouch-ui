import { useId } from 'react';
import type { ThemeChoice } from '../data';

export function ThemeSystem({ choice, resolved, onChange }: { choice: ThemeChoice; resolved: string; onChange: (choice: ThemeChoice) => void }) {
  const id = useId();
  return <section className="specimen w-full max-w-[580px] rounded-[28px] border border-line bg-surface p-7 shadow-panel max-sm:rounded-[23px] max-sm:p-[21px] theme-specimen" aria-label="Appearance preferences">
    <div className="specimen-heading mb-6 flex items-center justify-between gap-4 max-sm:gap-2"><span className="eyebrow text-[9px] font-semibold uppercase tracking-[.12em] text-muted">Your workspace</span><span className="status-chip"><i />All settled</span></div>
    <div className="theme-art" aria-hidden="true"><div className="art-orbit" /><div className="art-sun" /><div className="art-window"><span /><span /><span /></div><span className="art-caption">A little room to focus.</span></div>
    <div className="section-heading flex items-center justify-between gap-4"><div><h2>Feels like you.</h2><p>A comfortable canvas for your next idea.</p></div><span className="small-mark" aria-hidden="true">Aa</span></div>
    <fieldset className="theme-options"><legend>Appearance</legend>{(['light', 'dark', 'system'] as const).map(value => <label key={value} className="theme-option" data-selected={choice === value}>
      <input type="radio" name={id} value={value} checked={choice === value} onChange={() => onChange(value)} />
      <span className={'theme-swatch swatch-' + value} aria-hidden="true"><i /><i /><i /></span><span>{value[0].toUpperCase() + value.slice(1)}</span><span className="radio-mark" aria-hidden="true" />
    </label>)}</fieldset>
    <p className="quiet-note mt-[18px] text-[10px] leading-[1.7] text-muted" role="status">{choice === 'system' ? 'Following your device. Currently ' + resolved + '.' : 'Your ' + choice + ' preference is saved on this device when storage is available.'}</p>
  </section>;
}
