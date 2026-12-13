// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import React, { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AccessibilityInfo, useColorScheme } from 'react-native';
import type { ThemeChoice } from './state';
const palettes = {
  light: { background: '#f3f4f6', surface: '#ffffff', soft: '#eef0f4', text: '#1d2430', secondary: '#596373', border: '#dce1e8', accent: '#235ccf', onAccent: '#ffffff', danger: '#b3261e' },
  dark: { background: '#101216', surface: '#1b1f26', soft: '#282e39', text: '#f1f4f9', secondary: '#b4bdcc', border: '#3a4351', accent: '#a9c7ff', onAccent: '#10274b', danger: '#ffb4ab' },
};
type Colors = typeof palettes.light;
type Theme = { choice: ThemeChoice; setChoice: (value: ThemeChoice) => void; dark: boolean; colors: Colors; reduceMotion: boolean; reduceOverride: boolean; setReduceOverride: (value: boolean) => void; systemReduce: boolean };
const Context = createContext<Theme | null>(null);
export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [choice, setChoice] = useState<ThemeChoice>('system');
  const [systemReduce, setSystemReduce] = useState(true);
  const [reduceOverride, setReduceOverride] = useState(false);
  useEffect(() => {
    let alive = true;
    void AccessibilityInfo.isReduceMotionEnabled().then(value => { if (alive) setSystemReduce(value); }).catch(() => {});
    const listener = AccessibilityInfo.addEventListener('reduceMotionChanged', setSystemReduce);
    return () => { alive = false; listener.remove(); };
  }, []);
  const dark = choice === 'system' ? system === 'dark' : choice === 'dark';
  const value = useMemo(() => ({ choice, setChoice, dark, colors: palettes[dark ? 'dark' : 'light'], reduceMotion: systemReduce || reduceOverride, reduceOverride, setReduceOverride, systemReduce }), [choice, dark, systemReduce, reduceOverride]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useTheme(): Theme {
  const value = useContext(Context);
  if (!value) throw new Error('Wrap this view in ThemeProvider.');
  return value;
}
