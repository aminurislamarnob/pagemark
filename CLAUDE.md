# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

> Expo SDK **54** — APIs differ across versions. Read https://docs.expo.dev/versions/v54.0.0/ before writing Expo code.

## Commands

- `npm start` — dev server (`npm run ios` / `android` for a simulator)
- `npm run typecheck` — `tsc --noEmit`
- `npx expo export --platform ios --output-dir dist` — bundle compile check (catches runtime import errors `tsc` misses; delete `dist` after)

No tests/linter exist yet. **"Verify" = typecheck + export.** Install native deps with `npx expo install`; npm may need `--legacy-peer-deps` (`react-dom` pinned to `19.1.0` to resolve an `ERESOLVE` peer conflict).

## Architecture

Book-tracking app, **currently a static UI prototype** — screens render mock data from `src/data/lib.ts`; no state/persistence/working features. `IMPLEMENTATION_PLAN.md` is the roadmap; consult it before adding functionality.

Stack: Expo Router v6 (file-based), RN 0.81 / React 19, TS strict. Alias `@/*` → `src/*`. Entry `expo-router/entry` (no `App.tsx`).

**Routing (`app/`):** `_layout.tsx` = root (fonts → `GestureHandlerRootView` → `SafeAreaProvider` → `ThemeProvider` → `Stack`; renders nothing until fonts load). `(tabs)/` is the main app with a **custom `TabBar`** (`src/components/TabBar.tsx`) — the center Scan FAB is not a tab route, it `router.push('/scan')`. `onboarding/` has its own nested stack. Other routes (`library`, `notes`, `book/[id]`, `timer`, etc.) are pushed on the root Stack.

**Theming — read before editing any screen:**
- `src/theme/tokens.ts`: `PM` (brand palette + constant accents), `THEMES`, `FONT` (values must match the family strings registered in `app/_layout.tsx`), `SHADOW`, `BOOK_PALETTES`.
- `src/theme/ThemeContext.tsx`: `useTheme()` → `{ mode, setMode, c }`. Persisted in AsyncStorage; `'auto'` via `useColorScheme()`.
- Screens pull colors at runtime: `const { c } = useTheme()` → `c.bg/card/text/muted/border`; `c.feature`/`c.onFeature` = dark hero card; Night adds `borderWidth: c.isDark ? 1 : 0`. **Accents stay constant** via `PM.*`.
- **Intentionally not themed** (don't "fix"): `scan`, `scan-confirm`, `timer`, `wrapped`, `share`, and the Goals/Share decorative panels.

**Shared styles (`src/theme/styles.ts`):** `g` = color-free layout/type primitives. Pattern: `style={[g.rowBetween, { paddingHorizontal: 24 }]}` (shared layout first, runtime colors inline). Gotcha: imported `g`/`c` collide with common loop vars — existing code renames them (`gn`, `ch`, `t.n`); keep that.

**Components (`src/components/`):** `Icon` (one SVG set; `d` split on `' M'`; add to `PATHS`), `BookCover` (generative; `palette`→`BOOK_PALETTES`, `variant` 0–3), `ui.tsx` (`PMButton/PMChip/PMProgress/PMRing` + text helpers). `Screen.tsx` exists but is unused — screens inline their own safe-area handling.
