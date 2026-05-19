import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { THEMES, ThemeColors, ThemeName } from './tokens';

const STORAGE_KEY = 'pm-theme-mode';

type ThemeCtx = {
  /** The user's selected mode, including 'auto'. */
  mode: ThemeName;
  /** Resolved palette ('auto' collapsed to paper / night via system). */
  c: ThemeColors;
  setMode: (m: ThemeName) => void;
};

const Ctx = createContext<ThemeCtx | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme(); // 'light' | 'dark' | null
  const [mode, setModeState] = useState<ThemeName>('paper');

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((v) => {
        if (v === 'paper' || v === 'cream' || v === 'night' || v === 'auto') setModeState(v);
      })
      .catch(() => {});
  }, []);

  const setMode = (m: ThemeName) => {
    setModeState(m);
    AsyncStorage.setItem(STORAGE_KEY, m).catch(() => {});
  };

  const resolved = mode === 'auto' ? (system === 'dark' ? 'night' : 'paper') : mode;
  const c = THEMES[resolved];

  return <Ctx.Provider value={{ mode, c, setMode }}>{children}</Ctx.Provider>;
}

export function useTheme(): ThemeCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error('useTheme must be used within ThemeProvider');
  return v;
}
