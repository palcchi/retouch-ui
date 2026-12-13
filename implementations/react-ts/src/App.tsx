import { useEffect, useState } from 'react';
import { exampleIds, examples } from './data';
import type { ExampleId } from './data';
import { useTheme } from './useTheme';
import { ThemeSystem } from './components/ThemeSystem';
import { LayoutStudy } from './components/LayoutStudy';
import { CustomSelect } from './components/CustomSelect';
import { MorphStudy } from './components/MorphStudy';

export function App({ initialExample = 'theme-system', framework = 'React + TypeScript', links }: { initialExample?: ExampleId; framework?: string; links?: (id: ExampleId) => string }) {
  const [active, setActive] = useState(initialExample), theme = useTheme(), detail = examples[active];
  useEffect(() => { const read = () => { const next = new URLSearchParams(location.search).get('example'); if (exampleIds.includes(next as ExampleId)) setActive(next as ExampleId); }; if (!links) { read(); addEventListener('popstate', read); } return () => removeEventListener('popstate', read); }, [links]);
  function navigate(id: ExampleId) { setActive(id); const url = new URL(location.href); url.searchParams.set('example', id); history.pushState(null, '', url); }
  return <div className="app-shell"><header className="site-header"><a className="wordmark" href="https://palcchi.github.io/retouch-ui/">retouch ui</a><span className="framework-label">{framework}</span><button type="button" className="theme-toggle" aria-label={'Switch to ' + (theme.resolved === 'dark' ? 'light' : 'dark') + ' theme'} onClick={() => theme.choose(theme.resolved === 'dark' ? 'light' : 'dark')}>{theme.resolved === 'dark' ? '☀' : '☾'}</button></header><nav className="example-nav" aria-label="Starter examples">{exampleIds.map(id => links ? <a key={id} href={links(id)} aria-current={active === id ? 'page' : undefined}>{id === 'theme-system' ? 'Appearance' : id === 'study-layout' ? 'Layout' : id === 'custom-select' ? 'Dropdown' : 'Morph'}</a> : <button type="button" key={id} aria-current={active === id ? 'page' : undefined} onClick={() => navigate(id)}>{id === 'theme-system' ? 'Appearance' : id === 'study-layout' ? 'Layout' : id === 'custom-select' ? 'Dropdown' : 'Morph'}</button>)}</nav><main><div className="page-heading"><span className="eyebrow">{detail.category}</span><h1>{detail.title}</h1><p>{detail.description}</p></div><div className="demo-stage">{active === 'theme-system' ? <ThemeSystem choice={theme.choice} resolved={theme.resolved} onChange={theme.choose} /> : active === 'study-layout' ? <LayoutStudy /> : active === 'custom-select' ? <CustomSelect /> : <MorphStudy />}</div></main><footer className="site-footer"><a href="https://palcchi.github.io/retouch-ui/">Built with Retouch UI</a><span>Four considered examples. Make them your own.</span></footer></div>;
}
