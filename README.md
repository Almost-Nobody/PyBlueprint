# Python Teach

A free, static website that teaches modern Python to absolute beginners. Runs in the browser — no backend, no accounts, no paid services.

## Features

- **Nature theme** — pale sage/cream background, soft shadows, gentle animations
- **Step-by-step flow** — one idea per screen, built piece by piece
- **Flashcards** — tap to expand more detail (works on phones, hover on desktop)
- **Real Python in the browser** — powered by Pyodide (loads on first visit, ~30 MB)
- **Growing plant progress** — a seed that sprouts as you complete steps
- **Arrow keys + Next/Back** — move between steps easily
- **Progress saved in localStorage** — survives page reloads
- **Responsive** — works on mobile and desktop

## How to run locally

### Option 1: Open the file directly (simplest)
Double-click `index.html` in your file explorer. The page will load, but Pyodide *may* need a server for its Web Worker. If the code box doesn't run, use Option 2.

### Option 2: Tiny local server (recommended)
From the project folder, run:

```bash
node server.js
```

Then open http://localhost:8000 in your browser.

> **Note:** If you don't have Node.js, you can use Python instead:
> ```bash
> python -m http.server 8000
> ```

## Project structure

```
python-teach/
├── index.html
├── server.js                # tiny local static server (Node.js) — for testing only
├── css/
│   ├── theme.css            # CSS variables per theme (nature + placeholders)
│   ├── styles.css           # layout, responsive, header/footer
│   ├── components.css       # cards, code box, outputs
│   ├── animations.css       # gentle animations
│   ├── lesson-flow.css      # step flow, flashcards, line-building, nav buttons
│   ├── plant-progress.css   # growing plant progress indicator
│   └── celebration.css      # celebration screen styles
├── js/
│   ├── app.js               # small starter: wires the step flow together
│   ├── engine.js            # Pyodide runner (load, runCode)
│   ├── progress.js          # localStorage wrapper (login-ready)
│   ├── plant-progress.js    # plant progress indicator logic
│   ├── step-nav.js          # Next/Back buttons, step dots, arrow keys
│   ├── step-renderer.js     # renders one step (flashcard or line-built)
│   ├── final-task.js        # final code task + Pyodide output check
│   ├── celebration.js       # celebration screen + "Continue" button
│   └── data/
│       ├── lessons.js       # lesson content (print, lists, loops, if/else…)
│       └── themes.js        # unlockable theme definitions
└── README.md
```

## Adding a new lesson

1. Open `js/data/lessons.js`
2. Append a new lesson object to the `LESSONS` array
3. That's it — the navigation, progress, and step flow handle the rest

Lesson fields:
- `id` — unique slug
- `title` / `subtitle` — shown at top
- `steps[]` — array of step objects:
  - `{ type: 'explain', title, body, extra }` — a flashcard
  - `{ type: 'build', pieces[], explain, extra }` — the line built piece by piece
- `finalTask` — `{ prompt, starter, expected }` — the learner's coding task
- `celebration` — `{ emoji, title, message, continueLabel }` — shown on success

## Adding a new theme

1. Edit `css/theme.css` — add a new `[data-theme="your-theme"]` block with variables
2. Edit `js/data/themes.js` — add the theme to `THEMES` array
3. Pick which lesson index unlocks it via `unlockedBy`

## Deploying

- **GitHub Pages**: push to a repo, enable Pages → `main` branch → `/ (root)`
- **Cloudflare Pages**: connect repo, build command: *none*, output folder: `/` (project root)

No build step required.

## Browser support

Modern browsers (Chrome 80+, Firefox 75+, Edge 80+, Safari 14+). Pyodide uses WebAssembly, Web Workers, and `SharedArrayBuffer` (requires COOP/COEP headers on some hosts). GitHub Pages and Cloudflare Pages both send the correct headers automatically.

## License

MIT — free to use, modify, and share.