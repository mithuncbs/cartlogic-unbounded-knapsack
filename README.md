# CartLogic — Unbounded Knapsack Shopping Simulator

An interactive, responsive website that turns the **Unbounded Knapsack
Problem** into a shopping-cart simulation: stock a shelf with products,
set your bag's capacity, and watch dynamic programming find the exact
combination — and quantities — of items that maximizes profit.

Built as a university lab project. Everything runs entirely in the
browser; there is no backend or database.

## Visit:- https://knapsack-shop.vercel.app/

## Features

- **Home** — plain-language explanation of the problem, the objective, and how the simulation works
- **Simulation** — add/edit/duplicate/delete products, search & sort, import/export JSON, set bag capacity, run the solver
- **Results** — max profit, weight used, remaining capacity, items selected, a printed-receipt summary, and a plain-English optimality explanation
- **Visualization** — a full dynamic-programming table (item types × capacity) that fills in step by step, with play/pause/replay/speed controls and animated backtracking to reveal the chosen items
- **Dashboard** — shelf and simulation stats, plus a profit-to-weight ratio chart
- **History** — every run is saved automatically; restore, delete, or compare two runs side by side
- **About** — the algorithm, the DP recurrence, and its time/space complexity
- **Light & dark mode**, fully responsive (desktop → mobile), keyboard-accessible, animated throughout with Framer Motion
- Everything (products, capacity, theme, history, last result) persists automatically via `localStorage`

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Framer Motion · Radix UI
primitives (hand-assembled into a small shadcn/ui-style component
library in `src/components/ui`, built locally rather than via the CLI)
· Zustand (+ `persist` middleware) · React Router · Recharts · Lucide
icons.

## Getting started

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # type-check and build a production bundle to dist/
npm run preview   # preview the production build locally
```

Requires Node.js 18+.

## Project structure

```
src/
  components/
    layout/      Navbar, Footer, ThemeToggle, PageTransition
    ui/           Hand-built shadcn-style primitives (Button, Card, Dialog, Tabs, ...)
    shopping/     ProductCard, ProductModal, CapacityMeter, ProductToolbar, ShoppingBag
    stats/        StatCard, NumberCounter (animated count-up)
    dp/            DPTable, DPControls — the DP visualization
    receipt/      Receipt — the signature printed-receipt component
    history/      HistoryCard
  pages/          Home, Simulation, Results, Visualization, Dashboard, History, About
  store/          useStore.ts — single Zustand store (persisted to localStorage)
  lib/            knapsack.ts (the algorithm), utils.ts
  data/           starter sample products
  types/          shared TypeScript types
  hooks/          useThemeSync
```

## The algorithm

`src/lib/knapsack.ts` contains two things:

1. **`solveUnboundedKnapsack`** — the real solver. A 1-D rolling array
   (`dp[w]`) gives the maximum profit for every capacity from `0` to the
   bag's capacity, reusing already-solved smaller capacities. A parallel
   `choice[]` array records which item last improved each cell, so the
   exact selected quantities can be reconstructed by walking that trail
   backward. **Time: O(n × capacity). Space: O(capacity).**

2. **`buildDPVisualization`** — builds a full 2-D table (item types ×
   capacity) purely so the Visualization page can show every
   intermediate cell, plus an ordered list of "fill" steps and a
   "backtrack" trail for the animated playback. This is intentionally
   less space-efficient than the real solver — it exists only to make
   the algorithm's reasoning visible.

## Notes

- Bag capacity is capped at 60 units in the UI so the DP table stays
  readable on screen (no internal scrolling is required, but the table
  can scroll horizontally if you resize very small).
- Import expects a JSON array of `{ name, weight, profit, emoji? }` objects — use Export to see the exact shape.
