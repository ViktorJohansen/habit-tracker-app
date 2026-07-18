# Waypoint — Gamified Habit Tracker (Frontend)

A React + Vite frontend for a habit-tracking app with gamification: streaks,
XP/levels, achievements, and a friend leaderboard. Built from the product
spec's user stories and functional requirements. **All data is mocked** —
there is no backend, database, or network call anywhere in the app.

## What's inside

| Area | Where | Spec reference |
|---|---|---|
| Dashboard, level/XP bar, points | `src/components/Dashboard.jsx`, `LevelPanel.jsx` | US-01, US-05, FR-13, FR-18 |
| Streak rings (tree-ring visual) | `src/components/StreakRing.jsx` | US-02, US-03, FR-02, FR-11 |
| Perfect-day bonus tracker | `src/components/TodayProgress.jsx` | FR-03 |
| Achievements / badges | `src/components/AchievementsPanel.jsx` | US-08–US-10, FR-19–FR-24 |
| Leaderboard | `src/components/Leaderboard.jsx` | US-12, FR-28 |
| Mock data & point math | `src/data/mockData.js` | Section 5.1 data model |

Marking a habit "done" on the dashboard updates its streak ring, awards
points at the correct streak multiplier, and nudges the XP bar — all
client-side state, simulating what a real `POST /api/habits/{id}/complete`
call would return.

## Project structure

```
habit-tracker/
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── data/
    │   └── mockData.js
    └── components/
        ├── Header.jsx
        ├── Dashboard.jsx
        ├── TodayProgress.jsx
        ├── LevelPanel.jsx
        ├── HabitCard.jsx
        ├── StreakRing.jsx
        ├── AchievementsPanel.jsx
        ├── Leaderboard.jsx
        └── Icon.jsx
```

## Run it locally

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the URL Vite prints (typically `http://localhost:5173`).

Build a production bundle:

```bash
npm run build
npm run preview   # serve the built dist/ folder locally
```

## Deploy to Vercel

This repo already includes a `vercel.json` configured for a Vite static
build, with an SPA rewrite so client-side tab navigation doesn't 404 on
refresh.

**Option A — Vercel CLI**

```bash
npm i -g vercel
vercel        # first deploy, follow the prompts
vercel --prod # promote to production
```

**Option B — Git + Vercel dashboard**

1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. In the [Vercel dashboard](https://vercel.com/new), import the repo.
3. Vercel will detect the Vite framework automatically (matches
   `vercel.json`); no extra configuration is required.
4. Click **Deploy**.

No environment variables, database, or API keys are needed — the entire
app runs on the mock data in `src/data/mockData.js`.

## Swapping in a real backend later

Every component reads from `src/data/mockData.js` and nothing else touches
data directly. To connect a real API:

1. Replace the exports in `mockData.js` with `fetch`/React Query calls
   matching the endpoints in the spec (e.g. `GET /api/users/me/gamification`,
   `POST /api/habits/{id}/complete`).
2. Move the optimistic-update logic currently in `Dashboard.jsx` to
   reconcile with the server response instead of computing points locally.
3. Components themselves shouldn't need to change shape-wise, since they
   already consume plain objects/arrays matching the spec's data model.

## Accessibility notes

- All interactive controls are real `<button>` elements with visible focus
  states and `aria-pressed`/`aria-selected` where relevant.
- Streak rings and progress rings carry `role="img"` with a descriptive
  `aria-label` for screen readers, since the visual alone doesn't convey
  the streak length.
- Respects `prefers-reduced-motion` (see `App.css`).
