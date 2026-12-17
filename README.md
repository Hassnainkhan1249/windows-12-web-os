# Windows 12 — Web OS Concept

An interactive **Windows 12 concept desktop** that runs in the browser, built with React, TypeScript and
Tailwind CSS. Open, drag, minimise and maximise windows, use the Start menu and Action Center, and try
eleven built-in mini apps.

## Features

- **Lock screen** with live clock; click to unlock
- **Desktop** with icons and wallpaper
- **Window manager**: drag, focus/z-order, minimise, maximise, close
- **Taskbar** with running apps, centred Start button and system tray
- **Start menu** with pinned apps and search
- **Action Center**: quick toggles and notifications

### Built-in apps

| App | What works |
|---|---|
| File Explorer | Browse a mock file system |
| Edge | Browser shell |
| Settings | Light/dark theme and personalisation |
| Microsoft Store | App catalogue |
| Photos | Gallery viewer |
| Notepad | Edit text |
| Calculator | Working calculator |
| Terminal | `help`, `dir`, `echo`, `date`, `whoami`, `ver` and more |
| Paint | Freehand drawing on canvas |
| Copilot | Chat-style assistant panel (mock) |
| About Windows 12 | System info |

## Tech stack

React 19 · TypeScript · Vite 7 · Tailwind CSS 4

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # single-file production build in dist/
```

## Project structure

```
src/
├── App.tsx              OS state: open windows, focus, lock screen
├── apps.ts              App registry (id, name, icon, component)
├── types.ts
└── components/
    ├── LockScreen.tsx  Desktop.tsx  Taskbar.tsx  StartMenu.tsx  ActionCenter.tsx
    ├── Window.tsx       Draggable, resizable window frame
    ├── AppIcon.tsx
    └── apps/            Explorer, Edge, Settings, Store, Photos, Notepad,
                         Calculator, Terminal, Paint, Copilot, About
```

## Disclaimer

A fan-made UI concept for learning purposes. Not affiliated with or endorsed by Microsoft.
