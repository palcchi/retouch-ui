import { useEffect, useState } from 'react';
import type { ThemeChoice } from './data';
import { connectPreviewBridge } from './previewBridge';

export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>('system');
  const [systemDark, setSystemDark] = useState(false);
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)');
    const update = () => setSystemDark(media.matches);
    update();
    try { const saved = localStorage.getItem('retouch-starter-theme'); if (saved === 'light' || saved === 'dark' || saved === 'system') setChoice(saved); } catch { /* An in-memory choice still works. */ }
    media.addEventListener('change', update);
    const disconnect = connectPreviewBridge(setChoice);
    return () => { media.removeEventListener('change', update); disconnect(); };
  }, []);
  const resolved = choice === 'system' ? (systemDark ? 'dark' : 'light') : choice;
  useEffect(() => { document.documentElement.dataset.theme = resolved; }, [resolved]);
  function choose(next: ThemeChoice) { setChoice(next); try { localStorage.setItem('retouch-starter-theme', next); } catch { /* Storage is optional. */ } }
  return { choice, resolved, choose };
}

export function motionAllowed() {
  return document.documentElement.dataset.paused !== 'true' && document.documentElement.dataset.motion !== 'reduce' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
}
