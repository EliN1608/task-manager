# Task Manager

A lightweight, minimal task management app built with React + Vite. Add, edit, complete, and filter tasks with persistent local storage—no external dependencies.

## Features

- ✅ **Add tasks** – Submit new tasks with simple form validation
- ✅ **Edit tasks** – Inline editing with save/cancel and Enter/Escape hotkeys
- ✅ **Toggle completion** – Mark tasks done with a checkbox
- ✅ **Delete tasks** – Remove individual tasks
- ✅ **Filter tasks** – View All / Active / Completed with visual highlighting
- ✅ **Task counter** – Display count of active (incomplete) tasks
- ✅ **Clear completed** – Bulk remove all completed tasks
- ✅ **Dark theme** – Gradient background with glass-effect cards
- ✅ **Persistent storage** – Auto-save to localStorage (tasks_v1)
- ✅ **No external libs** – Pure React + CSS

## Tech Stack

- **React** 19.2.0 – UI framework with hooks
- **Vite** 7.2.4 – Fast build tool and dev server
- **ESLint** – Code linting with React plugins
- **CSS** – Custom styling with glass-effect cards and responsive layout

## Getting Started

### Requirements
- **Node.js** 18+ (with npm)

### Setup

```bash
npm install
```

### Development

Start the dev server with hot reload:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

Create an optimized production build:

```bash
npm run build
```

### Preview

Preview the production build locally:

```bash
npm run preview
```

### Lint

Check code with ESLint:

```bash
npm run lint
```

## Components & Responsibilities

- **App.jsx** – Root component managing task state, CRUD handlers, filter logic, and localStorage persistence with error handling
- **NewTask.jsx** – Form input with submit button for adding new tasks with trim validation and auto-focus
- **TaskSection.jsx** – Container composing the "My Tasks" card with header, FilterBar, TaskCounter, Clear Completed button, and TaskList
- **TaskItem.jsx** – Individual task card with checkbox, text display, and edit/delete actions; switches to inline edit mode with save/cancel buttons
- **FilterBar.jsx** – Segmented control buttons for filtering tasks (All / Active / Completed) with active state highlighting
- **TaskList.jsx** – Vertical list renderer with filter-aware empty state messages when no tasks match current filter
- **TaskCounter.jsx** – Badge showing count of active (incomplete) tasks, updated in real-time

## Recent Updates (Short)

- **Topbar layout refinement** – Counter badge and Clear Completed button grouped on the right, filter controls aligned on the left for better visual hierarchy
- **Edit mode button order** – Swapped Save/Cancel positions for improved UX (Cancel on left, Save on right in edit row)
- **Input overlap prevention** – Edit row uses flex layout with proper sizing to prevent text input from overlapping action buttons
- **Add Task card spacing** – Reduced empty vertical space with `.card--add` modifier for more compact layout
- **Task row alignment** – Actions grouped together, checkbox positioned consistently, improved single-row layout stability

## Storage

Tasks are automatically saved to browser `localStorage` under the key `tasks_v1`. The storage is loaded on app mount with error handling—corrupted data gracefully falls back to an empty list. Filter state is **not** persisted and defaults to "all" on page load.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimized production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint on source files |

## Known Limitations

- Filter state is not persisted across page reloads (always starts with "All Tasks")
- No undo/redo functionality for task operations
- No task sorting or reordering features

## Browser Support

Works on all modern browsers with:
- ES2020+ support (crypto.randomUUID)
- localStorage API
- CSS backdrop-filter (for glass effect)
