# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server with HMR
npm run build     # Production build to dist/
npm run preview   # Serve production build locally
npm run lint      # ESLint (flat config, targets **/*.{js,jsx})
```

No test framework is configured — there are no test files or test scripts.

## Architecture

**Entry chain:** `index.html` → `src/main.jsx` → `App.jsx` → all components

**State management:** All todo state lives in `src/hooks/useTodos.js`. It persists to `localStorage` under the key `"claude-todos"` via a `useEffect`. Todo shape: `{ id, text, completed, priority: 'low'|'medium'|'high', dueDate, createdAt }`. There is no Context API, Redux, or Zustand — all state flows down as props from `App.jsx`.

**App.jsx** owns UI state: `darkMode` (toggled via `document.documentElement.classList`), `filter`, and celebration flags (`celebrating`, `bigCelebrating`). Filtering is a `useMemo`-derived array passed to `TodoList`.

**Drag-and-drop reordering:** `TodoList.jsx` wraps items in `DndContext` + `SortableContext` from @dnd-kit. `onDragEnd` calls `reorder(activeId, overId)` using `@dnd-kit/sortable`'s `arrayMove`.

**Celebration system:** Completing a single task fires `Celebration.jsx` (5s confetti burst). When all todos transition to 100% complete, `BigCelebration.jsx` fires (60s fireworks). A `was100` ref in `App.jsx` prevents re-triggering without an actual state transition.

**Unrendered code:** `CarScene.jsx` and `src/hooks/useCarPosition.js` are fully implemented (animated SVG car with random waypoint navigation) but `CarScene` is not imported in `App.jsx`.

## Tech Stack Notes

- **Tailwind v4** — uses `@tailwindcss/vite` plugin, no `tailwind.config.js`. Dark mode uses a manual `@variant dark` declaration in `src/index.css` (class strategy on `<html>`).
- **Framer Motion** — used throughout for all animations (`motion.div`, `AnimatePresence`, `layout` prop for list reordering).
- **ESLint flat config** (v10) — `eslint.config.js` extends `js.configs.recommended`, `reactHooks`, and `reactRefresh`.
- **Plain JavaScript/JSX** — no TypeScript despite `@types/react` devDependencies being present.
- `App.css` is dead code; `App.jsx` imports `./index.css`.
