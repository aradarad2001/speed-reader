# Speed Reader — Claude Code Guide

## Tech Stack

- **React 19** + **TypeScript** + **Vite 8**
- No external UI libraries — plain CSS with CSS custom properties for theming
- No state management library — React hooks only

## Key Files

| File | Purpose |
|------|---------|
| `src/hooks/useRSVP.ts` | Core RSVP engine: timer, play/pause, seek, rechunking |
| `src/utils/textUtils.ts` | Word splitting, chunking, Hebrew detection, time formatting |
| `src/components/Reader.tsx` | Word display, auto-RTL for Hebrew |
| `src/components/Controls.tsx` | WPM slider, chunk-size buttons, playback controls |
| `src/index.css` | All styles; `.dark` / `.light` classes on `.app` control theming |

## Dev Commands

```bash
npm run dev          # start dev server (http://localhost:5173)
npm run build        # type-check + production build → dist/
npm run preview      # preview the dist/ build
npx tsc --noEmit     # type-check only
```

## Architecture Notes

- `useRSVP` owns all reading state. Components are stateless/controlled.
- `currentIndexRef` and `chunksRef` keep refs in sync with state so the `setInterval` callback always reads fresh values without stale closure issues.
- When `chunkSize` changes mid-read, words are re-chunked and the index is clamped proportionally.
- Dark mode is stored in `localStorage` and applied via a `.dark` CSS class on the root `<div>` — no `prefers-color-scheme` media query, so user toggle always wins.

## Adding Features — Common Patterns

### Add a new setting (e.g. font size)
1. Add state to `useRSVP` and expose it in the return value.
2. Add a control in `Controls.tsx`.
3. Apply the value in `Reader.tsx` via inline style or CSS variable.

### Add a new language / script
- `isHebrew()` in `textUtils.ts` uses Unicode range detection. Add more ranges there and return the correct `dir` attribute in `Reader.tsx`.

### Persist settings across sessions
- Add `localStorage.setItem` / `getItem` calls inside the relevant `useState` initializer and setter in `useRSVP.ts` (pattern already used for dark mode in `App.tsx`).

## Deployment

See `README.md` for full VPC / Nginx / Docker deployment steps.

The build is a fully static site — `dist/` can be served from any CDN or static host.
