# PageMark

A book-tracking mobile app — scan a cover, log reading sessions, and watch a quiet reading life take shape. Built with Expo and React Native from a Claude Design handoff.

> **Status:** static UI prototype. All 17 screens are implemented and navigable with a full design system and theming, but they currently render mock data. See [`IMPLEMENTATION_PLAN.md`](./IMPLEMENTATION_PLAN.md) for the phased roadmap to a dynamic, production-ready app.

## Features (UI)

- **Onboarding** — welcome, camera intro, yearly-goal picker
- **Home / Library** — today dashboard, currently-reading card, streak & goal rings, bookshelves
- **Scan** — camera viewfinder + detected-book confirm sheet
- **Reading** — book detail, focus-mode timer, notes / quotes / voice feed
- **Insights** — stats dashboard, activity heatmap, goals & challenges, achievements, annual "Wrapped"
- **Personal** — settings with a working **Paper / Cream / Night / Auto** theme picker, Instagram-style share card

## Tech stack

- [Expo](https://expo.dev) SDK 54 · [Expo Router](https://docs.expo.dev/router/introduction/) v6 (file-based routing)
- React Native 0.81 · React 19 · TypeScript (strict)
- `react-native-svg` (icons, generative covers, progress rings)
- `@react-native-async-storage/async-storage` (theme persistence)
- Fonts: Instrument Serif · DM Sans · JetBrains Mono (`@expo-google-fonts`)

## Getting started

**Prerequisites:** Node 20+, the [Expo Go](https://expo.dev/go) app or an iOS/Android simulator.

```bash
# install dependencies
npm install --legacy-peer-deps

# start the dev server
npm start
# then press i (iOS), a (Android), w (web), or scan the QR with Expo Go
```

> `--legacy-peer-deps` is required: `react-dom` is pinned to `19.1.0` to resolve an `ERESOLVE` peer conflict. Install native/Expo packages with `npx expo install <pkg>` so versions stay SDK-54-compatible.

### Scripts

| Command | Description |
| --- | --- |
| `npm start` | Expo dev server |
| `npm run ios` / `android` / `web` | Dev server + that platform |
| `npm run typecheck` | `tsc --noEmit` |

There is no test runner or linter yet (see roadmap Phase 12). To verify a change: run `npm run typecheck` and a bundle check — `npx expo export --platform ios --output-dir dist` (then delete `dist`).

## Project structure

```
app/                 Expo Router routes (file-based)
  _layout.tsx        root: fonts, providers, Stack
  index.tsx          → redirects into onboarding
  onboarding/        welcome · scan · goal (nested stack)
  (tabs)/            main app: Home, Stats, You + custom TabBar
  ...                library, notes, timer, book/[id], share, etc.
src/
  theme/             tokens, ThemeContext (useTheme), shared StyleSheet
  components/         Icon, BookCover, TabBar, UI primitives
  data/lib.ts        mock data (to be replaced — see roadmap)
```

Path alias: `@/*` → `src/*`.

### Theming

Every screen is theme-aware. Colors are pulled at runtime via `useTheme()` (`const { c } = useTheme()`), while brand accents stay constant. The selected mode persists across launches and `Auto` follows the system appearance. A few immersive screens (scan, timer, wrapped, share) are intentionally fixed-dark by design.

## Roadmap

The app is UI-complete but not yet functional. [`IMPLEMENTATION_PLAN.md`](./IMPLEMENTATION_PLAN.md) breaks the path to production into 14 phases — data layer, state, camera/metadata, real sessions & stats, notifications, hardening, testing, and store release.

## License

Private project.
