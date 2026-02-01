# Task Manager

A lightweight, minimal task management app built with React + Vite. Add, edit, complete, and filter tasks with persistent local storage—no external dependencies.

## Features

- ✅ **Add tasks** – Submit new tasks with simple form validation
- ✅ **Edit tasks** – Inline editing with save/cancel and Enter/Escape hotkeys
- ✅ **Toggle completion** – Mark tasks done with a checkbox
- ✅ **Delete tasks** – Remove individual tasks
- ✅ **Filter tasks** – View All / Active / Completed
- ✅ **Task counter** – Display count of active (incomplete) tasks
- ✅ **Clear completed** – Bulk remove all completed tasks
- ✅ **Dark theme** – Gradient background with glass-effect cards
- ✅ **Persistent storage** – Auto-save to localStorage (tasks_v1)
- ✅ **No external libs** – Pure React + CSS

## Components

| Component | Responsibility |
|-----------|----------------|
| **App.jsx** | Root component managing task state, handlers, filter logic, and localStorage persistence |
| **NewTask** | Form input with submit button for adding new tasks with validation |
| **TaskSection** | Container composing FilterBar, TaskCounter, and TaskList for the tasks display |
| **TaskItem** | Individual task card with checkbox, text, and edit/delete/toggle actions |
| **FilterBar** | Segmented control buttons for filtering tasks (All / Active / Completed) |
| **TaskList** | Vertical list renderer with empty state when no tasks match filter |
| **TaskCounter** | Badge showing count of active (incomplete) tasks |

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

## Storage

Tasks are automatically saved to browser `localStorage` under the key `tasks_v1`. The storage is loaded on app mount with error handling—corrupted data gracefully falls back to an empty list. Filter state is **not** persisted.

## Known Issues

No known issues at the moment.

## Browser Support

Works on all modern browsers with:
- ES2020+ support (crypto.randomUUID)
- localStorage API
