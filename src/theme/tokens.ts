// PageMark — shared design tokens, ported from the Claude Design handoff.

export const PM = {
  ink: '#1a1612',
  inkSoft: '#3a322a',
  muted: '#8a7e72',
  mutedSoft: '#a89c8e',
  paper: '#faf7f2',
  cream: '#f0ebe3',
  warm: '#e8dfd3',
  border: '#e3dcd0',
  borderSoft: '#efe8dc',
  card: '#ffffff',

  accent: '#c2582a',
  accentLight: '#e87c4f',
  accentBg: '#fbeee5',

  teal: '#2a7c72',
  tealLight: '#3a9e92',
  tealBg: '#e3efed',

  gold: '#b08a3a',
  rose: '#9c4a5a',
  purple: '#6b4c8a',
  blue: '#3a6b9f',
  green: '#4a8a5c',

  darkInk: '#f6f1e8',
  darkBg: '#16110c',
  darkCard: '#221a13',
  darkBorder: '#2e251c',
} as const;

export const RADIUS = { sm: 8, md: 14, lg: 20, xl: 28, pill: 999 } as const;

/* ── Theme palettes ──────────────────────────────────────────────
 * Surface + text colors vary per theme. Brand accents (accent, teal,
 * gold, …) stay constant across themes, matching the design where
 * only background / ink shift between Paper · Cream · Night.
 * `feature` is the intentionally-dark hero card; `onFeature` its text.
 */
export type ThemeName = 'paper' | 'cream' | 'night' | 'auto';
export type ThemeColors = {
  bg: string;
  card: string;
  soft: string;
  warm: string;
  border: string;
  borderSoft: string;
  text: string;
  textSoft: string;
  muted: string;
  mutedSoft: string;
  feature: string;
  onFeature: string;
  isDark: boolean;
};

export const THEMES: Record<'paper' | 'cream' | 'night', ThemeColors> = {
  paper: {
    bg: '#faf7f2',
    card: '#ffffff',
    soft: '#f0ebe3',
    warm: '#e8dfd3',
    border: '#e3dcd0',
    borderSoft: '#efe8dc',
    text: '#1a1612',
    textSoft: '#3a322a',
    muted: '#8a7e72',
    mutedSoft: '#a89c8e',
    feature: '#1a1612',
    onFeature: '#ffffff',
    isDark: false,
  },
  cream: {
    bg: '#f0ebe3',
    card: '#faf7f2',
    soft: '#e8dfd3',
    warm: '#e0d4c2',
    border: '#ddd2c2',
    borderSoft: '#e6dccd',
    text: '#1a1612',
    textSoft: '#3a322a',
    muted: '#857a6e',
    mutedSoft: '#a2978a',
    feature: '#1a1612',
    onFeature: '#ffffff',
    isDark: false,
  },
  night: {
    bg: '#16110c',
    card: '#221a13',
    soft: '#1f1810',
    warm: '#2e251c',
    border: '#2e251c',
    borderSoft: '#271f17',
    text: '#f6f1e8',
    textSoft: '#d8cfbf',
    muted: '#9a8d7c',
    mutedSoft: '#6f6456',
    feature: '#271f17',
    onFeature: '#f6f1e8',
    isDark: true,
  },
};

export const FONT = {
  serif: 'InstrumentSerif',
  serifItalic: 'InstrumentSerifItalic',
  sans: 'DMSans',
  sansMed: 'DMSansMedium',
  sansSemi: 'DMSansSemiBold',
  sansBold: 'DMSansBold',
  mono: 'JetBrainsMono',
} as const;

export const SHADOW = {
  sm: {
    shadowColor: '#1a1612',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  md: {
    shadowColor: '#1a1612',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  lg: {
    shadowColor: '#1a1612',
    shadowOpacity: 0.1,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
} as const;

export const BOOK_PALETTES = [
  { bg: '#c2582a', fg: '#f6e9d7', ac: '#e87c4f' },
  { bg: '#2a4858', fg: '#e8d9b5', ac: '#7a9bb0' },
  { bg: '#1a3a2a', fg: '#d4c89a', ac: '#5a8a6a' },
  { bg: '#f0e3c2', fg: '#3a2818', ac: '#c2582a' },
  { bg: '#5a2a3a', fg: '#e8c8b8', ac: '#c76b7f' },
  { bg: '#2a2520', fg: '#e8dfd3', ac: '#c2582a' },
  { bg: '#7a6a4a', fg: '#f0ebe3', ac: '#2a4858' },
  { bg: '#e8a35a', fg: '#3a2818', ac: '#5a2a1a' },
  { bg: '#3a3a5a', fg: '#d4c8e8', ac: '#9b6fbf' },
  { bg: '#a83a2a', fg: '#f6e9d7', ac: '#3a1a18' },
  { bg: '#1a2a3a', fg: '#7ac8c0', ac: '#e8b860' },
  { bg: '#d4c4a8', fg: '#3a2818', ac: '#7a4a2a' },
] as const;
