# PageMark — Production Implementation Plan

This document turns the current **static UI prototype** into a **dynamic, production-ready app**.
Work top to bottom; each phase depends on the ones before it. Check items off as you go.

> Status today: all 17 screens render with hardcoded mock data (`src/data/lib.ts`). Navigation, theming (Paper/Cream/Night/Auto), and fonts are done. There is **no state layer, no persistence of user data, no camera, no real timer, no derived stats**.

---

## Phase 0 — Decisions & Foundations

These choices shape everything else. Defaults are recommended; change only with reason.

- [ ] **Data strategy** — _Recommended: local-first._
  - Default: on-device only (no accounts). Optional cloud sync is a later, separate epic.
  - Decision to confirm: local-only vs. accounts + sync (Supabase/Firebase). Affects Phases 1 & 13.
- [ ] **State management** — Adopt **Zustand** (lightweight, fits the codebase). Add `zustand`.
- [ ] **Persistence engine** — Start with **`expo-sqlite`** for relational data (books, sessions, notes scale over time). `@react-native-async-storage/async-storage` (already installed) stays for small key-value prefs (theme, onboarding flag).
  - Alternative if you want to ship faster: AsyncStorage-only with JSON blobs (acceptable < ~500 books; migrate to SQLite later).
- [ ] **Book metadata source** — **Open Library API** (no key) primary, **Google Books API** fallback. Confirm rate limits / ToS.
- [ ] **Scanning approach** — **ISBN barcode** first (reliable). Cover OCR is a stretch goal, not v1.
- [ ] Create `src/lib/` for non-UI logic (db, api, stores, hooks, utils).
- [ ] Pin all new deps with `npx expo install` and verify against https://docs.expo.dev/versions/v54.0.0/ (per AGENTS.md).

**Dependencies to add (verify SDK 54 versions before installing):**
```
npx expo install expo-sqlite expo-camera expo-image-picker expo-audio \
  expo-notifications expo-file-system expo-sharing expo-haptics expo-keep-awake
npm i zustand
npm i -D jest jest-expo @testing-library/react-native @testing-library/jest-native
```

---

## Phase 1 — Data Model & Persistence Layer

- [ ] Define TypeScript domain models in `src/lib/models.ts`:
  - `Book` (id, isbn, title, author, year, pages, coverPalette/variant, shelf, status, currentPage, rating, startedAt, finishedAt, createdAt)
  - `ReadingSession` (id, bookId, startedAt, endedAt, durationSec, startPage, endPage, pagesRead)
  - `Note` (id, bookId, type: quote|note|voice, body, page, audioUri, tags[], createdAt)
  - `Goal` (yearlyTarget, dailyPagesTarget) and `Challenge` (id, title, target, progress, icon, color)
  - `UserProfile` (name, memberSince, accentColor, bookshelfStyle)
- [ ] Build the DB layer in `src/lib/db.ts`: schema creation, migrations table, typed CRUD helpers.
- [ ] Write a **migration runner** (versioned schema) so future model changes are safe.
- [ ] Seed/import: convert existing `src/data/lib.ts` mock into a one-time dev seed (behind a flag), then delete reliance on it from screens.
- [ ] Acceptance: app launches, DB initializes, CRUD unit-tested for each model.

---

## Phase 2 — Global State (Stores)

- [ ] `src/lib/stores/libraryStore.ts` — books list, add/update/delete, shelves, current book, search/filter/sort selectors.
- [ ] `src/lib/stores/sessionStore.ts` — active reading session, history, derived pace.
- [ ] `src/lib/stores/notesStore.ts` — notes/quotes CRUD, filters.
- [ ] `src/lib/stores/goalsStore.ts` — yearly goal, daily goal, challenges, streak.
- [ ] `src/lib/stores/profileStore.ts` — profile + app prefs (merge existing theme logic or keep `ThemeContext`).
- [ ] All stores hydrate from DB on app start (loading state) and write through on mutations.
- [ ] Add an app bootstrap gate in `app/_layout.tsx` (fonts + DB + store hydration) before rendering routes.
- [ ] Acceptance: changing data in one screen reflects everywhere; survives app restart.

---

## Phase 3 — Onboarding Logic

- [ ] Persist `onboardingComplete` + chosen yearly goal (AsyncStorage / profileStore).
- [ ] `app/index.tsx`: route to `/(tabs)` if onboarded, else `/onboarding/welcome`.
- [ ] `app/onboarding/goal.tsx`: make the number picker + slider interactive (state-driven), save on "Start reading".
- [ ] "Skip" and "Import from Goodreads" — wire Skip (no-op → continue); stub Import behind a "coming soon" or implement CSV import (Phase 11).
- [ ] Acceptance: first launch shows onboarding once; subsequent launches go straight to the app.

---

## Phase 4 — Library CRUD

- [ ] Replace mock arrays in `app/(tabs)/index.tsx` and `app/library.tsx` with `libraryStore` data.
- [ ] Implement **Add book** (manual entry form) and **Edit / Delete** (long-press or detail menu).
- [ ] Functional shelf tabs (All / Reading / Want / Done) — filter from store, real counts.
- [ ] Wire the **search** and **sliders/sort** icons (search by title/author; sort by recent/title/progress).
- [ ] Use `FlatList`/`FlashList` for the library grid (perf with large libraries).
- [ ] Empty states for each shelf (no books yet → CTA to scan/add).
- [ ] Acceptance: a user can add, edit, delete, search, and filter books; UI updates live.

---

## Phase 5 — Scan & Add via Camera

- [ ] Camera permission flow (request + denied/blocked fallback UI) using `expo-camera`.
- [ ] `app/scan.tsx`: live camera preview; **ISBN barcode** detection in "Barcode" mode.
- [ ] On detect → fetch metadata: `src/lib/api/books.ts` (Open Library → Google Books fallback), with loading + error states.
- [ ] `app/scan-confirm.tsx`: show fetched data; let user pick shelf + starting page; **Add to library** writes to store/DB.
- [ ] "Not it" / manual fallback when lookup fails.
- [ ] Photo-library import path via `expo-image-picker` (pick cover → manual entry).
- [ ] Add `NSCameraUsageDescription` / Android camera permission strings in `app.json`.
- [ ] Stretch: cover OCR mode (defer; document as out-of-scope for v1).
- [ ] Acceptance: scanning a real book's barcode adds it with correct metadata.

---

## Phase 6 — Reading Sessions & Timer

- [ ] `app/timer.tsx`: real timer (start/pause/resume/stop) with accurate elapsed time across re-renders.
- [ ] Keep screen awake during a session (`expo-keep-awake`); handle app background/foreground (persist start time, recompute on resume).
- [ ] On stop: prompt for end page → create `ReadingSession`, update book `currentPage`/status, recompute pace.
- [ ] "Resume reading" / "Continue reading" buttons start a session for the current book.
- [ ] Update streak on first session of a day; update daily-goal progress.
- [ ] Haptics on start/stop (`expo-haptics`).
- [ ] Acceptance: a logged session updates book progress, today's goal ring, and streak everywhere.

---

## Phase 7 — Notes, Quotes & Voice

- [ ] `app/notes.tsx`: list real notes from `notesStore`; functional filter chips (All/Quotes/Notes/Voice).
- [ ] Create/edit/delete: text note, quote (with page), tags.
- [ ] Voice notes: record/play with `expo-audio`; store file via `expo-file-system`; show real duration + waveform (can be static bars over real audio).
- [ ] Link notes to a book + page; surface "latest highlight" on Home quote card.
- [ ] Mic permission strings in `app.json`.
- [ ] Acceptance: notes/quotes/voice persist, filter, and appear on the book detail tabs.

---

## Phase 8 — Derived Insights (Stats, Heatmap, Goals, Achievements, Wrapped)

- [ ] `src/lib/derive.ts`: pure selectors computing all analytics from sessions/books — books read, pages, time, pace, monthly buckets, genre split, day-level heatmap, streaks, best reading hour.
- [ ] `app/(tabs)/stats.tsx`, `app/heatmap.tsx`: render from derived data (remove mock arrays). Empty/low-data states.
- [ ] `app/goals.tsx`: real yearly progress, projected finish date, monthly bars; **custom challenge CRUD**.
- [ ] `app/achievements.tsx`: implement a **badge rule engine** (`src/lib/achievements.ts`) — evaluate unlock conditions on relevant events; persist unlocked + XP/level.
- [ ] `app/wrapped.tsx`: compute the annual recap from the year's data; guard when the year has little data.
- [ ] Acceptance: insights are correct against a seeded dataset (unit-tested selectors).

---

## Phase 9 — Share

- [ ] `app/share.tsx`: render the chosen template with real book/quote/progress.
- [ ] Capture the card to an image (`react-native-view-shot` / `captureRef`) and **share** via `expo-sharing`; **Save** to library via `expo-media-library` (add dep + permission).
- [ ] Functional template switcher (Sunset/Night/Paper/Forest) and "Share to Stories".
- [ ] Acceptance: produces a real shareable image on device.

---

## Phase 10 — Notifications & Settings

- [ ] `expo-notifications`: schedule daily reading reminder at the chosen time; permission flow.
- [ ] Make `app/(tabs)/you.tsx` rows functional: Reminders (time picker), Daily goal, Yearly challenge, Accent color, Bookshelf style — all persisted to `profileStore`.
- [ ] Sync, Import (Goodreads/CSV), Export library — implement Export (JSON/CSV) and CSV Import; Sync stays stubbed unless Phase 13 is chosen.
- [ ] Edit profile (name/avatar initial).
- [ ] Acceptance: settings persist and actually change app behavior.

---

## Phase 11 — Production Hardening

- [ ] **Error boundaries** (root + per-stack) with a friendly fallback; centralized async error handling.
- [ ] **Loading / empty / error states** for every data-backed screen.
- [ ] **Form validation** (add/edit book, goals, challenges) with inline errors.
- [ ] **Performance**: `FlatList`/`FlashList` everywhere lists can grow, `React.memo`/stable callbacks for cards, image/cover memoization.
- [ ] **Accessibility**: roles/labels on touchables, hit slop, dynamic font scaling check, color-contrast pass per theme (esp. Night).
- [ ] **Crash + analytics**: integrate Sentry (`sentry-expo`) and lightweight analytics; gate behind env flag.
- [ ] **Logging/config**: `src/lib/config.ts` with env handling (`app.config.ts` + EAS env), no secrets in repo.
- [ ] **Data safety**: DB migration tests; export-before-migrate; guard against corrupt state.

---

## Phase 12 — Testing

- [ ] Unit tests: db CRUD, stores, derived selectors, achievement rules, API client (mock fetch).
- [ ] Component tests (React Native Testing Library): key screens render from store, empty states, forms.
- [ ] E2E (Maestro recommended for Expo): onboarding → scan/add → log session → see stats.
- [ ] CI: GitHub Actions running `tsc --noEmit`, lint, unit tests on PR.
- [ ] Acceptance: green CI; critical flows covered.

---

## Phase 13 — (Optional) Accounts & Cloud Sync

Only if Phase 0 chose accounts. Otherwise skip.

- [ ] Auth (Supabase Auth / Firebase Auth) + secure token storage (`expo-secure-store`).
- [ ] Remote schema mirroring local; **offline-first sync** with conflict resolution (last-write-wins or per-field).
- [ ] Migrate local data on first sign-in; multi-device tested.

---

## Phase 14 — Release & Store Submission

- [ ] App identity: final app name, bundle id / package, version, `app.json` (icon, splash, `scheme` already set).
- [ ] All permission usage strings (camera, mic, photos/media, notifications) with clear copy.
- [ ] EAS: `eas.json` profiles (development/preview/production); `eas build` iOS + Android.
- [ ] Store assets: screenshots (use real themed screens), description, keywords, privacy policy URL, data-collection disclosure.
- [ ] `eas submit` to TestFlight / Play Internal testing; beta feedback pass.
- [ ] Deep linking verified; production crash reporting verified.
- [ ] Acceptance: signed production builds installable; submitted for review.

---

## Suggested order of attack (critical path)

`Phase 0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8` makes the app genuinely usable.
`9 → 10` complete the feature set. `11 → 12 → 14` make it shippable. `13` is optional.

## Open decisions to confirm before Phase 1
1. Local-only vs. accounts + cloud sync?
2. SQLite (recommended) vs. AsyncStorage-only for v1?
3. Open Library vs. Google Books as primary metadata source?
4. Is cover-OCR scanning required for v1, or barcode-only acceptable?
