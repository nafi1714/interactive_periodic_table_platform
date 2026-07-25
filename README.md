# Nucleus — Interactive Periodic Table & Chemistry Learning Platform

A premium, dark-themed periodic table explorer covering all 118 confirmed elements, built with
React + Vite + Tailwind. No backend — everything runs locally and persists to `localStorage`.

This is **Phase 1** of a larger roadmap (see below). It's fully functional, not a demo.

## Features (Phase 1)

- **Interactive periodic table** — all 118 elements, laid out on real atomic-number positions
  (including the separated lanthanide/actinide rows), color-coded by chemical category.
- **Search & filters** — by name, symbol, atomic number, category, group, period, and phase.
  Non-matching elements dim rather than disappear, so the table's shape stays intact.
- **Element detail modal** — four tabs per element:
  - *Overview*: real Wikipedia-sourced summary, discovery info, appearance, block/group/period.
  - *Atomic Structure*: a custom SVG Bohr-model visualizer — nucleus, electron shells, orbiting
    electrons — with pause/resume, zoom, shell labels, and reset. Deliberately built with SVG +
    CSS animation instead of Three.js: same educational value, far smaller bundle and better
    performance on low-end devices.
  - *Properties*: full physical & atomic property table (density, melting/boiling point,
    electronegativity, ionization energies, electron configuration, etc).
  - *Notes*: personal, autosaving notes per element — stored only in your browser.
- **Compare tool** — pick any two elements and see key properties side by side with relative bars.
- **Dashboard** — favorites, notes, recently-viewed history, and an overall progress ring.
- Keyboard navigation (arrow keys move between elements, `Esc` closes), visible focus states,
  `prefers-reduced-motion` support, full SEO meta tags.

## Data source

Element data is derived from the [Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON)
public dataset, itself sourced from Wikipedia. Only the 118 IUPAC-confirmed elements are included —
element 119 ("Ununennium") is excluded because it remains hypothetical/unsynthesized.

## Getting started

```bash
npm install
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/
    layout/       Navbar, Hero, Footer
    table/        PeriodicTableGrid, ElementTile, FilterBar, StatsBar
    element/      ElementModal, AtomVisualizer, OverviewTab, PropertiesTab, NotesTab
    compare/      CompareView, ElementPicker
    dashboard/    DashboardView
    shared/       CategoryBadge, ProgressRing
  data/
    elements.json Real, sourced data for all 118 elements
  hooks/
    useLocalStorage.js   Generic localStorage-synced state
    useLearnerData.js    Favorites, notes, history, quiz scores
  utils/
    categories.js        Category colors & labels
    elementHelpers.js     Formatting, search matching, derived fields
  App.jsx
  main.jsx
```

## Roadmap

This ships as Phase 1 by design — the remaining features need real, non-fabricated content to
meet the "no fake data" bar, which takes deliberate work rather than being auto-generated in bulk:

- **Phase 2**: Quiz engine (MCQ, true/false, identify-the-element, difficulty levels, local
  leaderboard) + flashcards with flip/shuffle/bookmark, both driven off the existing real dataset.
- **Phase 3**: Chemistry reaction lab and compound explorer — scoped carefully so every reaction
  and compound shown is chemically accurate, not generated.

## Tech stack

React 19 · Vite · Tailwind CSS · Framer Motion · lucide-react icons
