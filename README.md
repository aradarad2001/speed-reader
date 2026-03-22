# Speed Reader

A browser-based RSVP (Rapid Serial Visual Presentation) speed reading app built with React + Vite + TypeScript.

## Features

- Flash words one at a time at configurable speed (50–1000 WPM)
- Read 1, 2, or 3 words at a time
- Auto-detects Hebrew text and switches to RTL display
- Clickable progress bar for jumping to any position
- Play / Pause / Restart controls
- Live stats: words read, WPM, time remaining
- Dark / light mode toggle (persisted in localStorage)
- Sample texts in English and Hebrew

## Requirements

- Node.js 18+
- npm 9+

## Quick Start (local dev)

```bash
git clone <repo-url>
cd speed-reader
npm install
npm run dev
```

Open http://localhost:5173

## Deploy on a VPC / Server

### Option 1 — Serve the static build with Nginx

```bash
# 1. Clone and build
git clone <repo-url>
cd speed-reader
npm install
npm run build          # outputs to dist/

# 2. Copy dist to your web root
sudo cp -r dist/* /var/www/html/

# 3. Nginx config (minimal)
# /etc/nginx/sites-available/speed-reader
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}

sudo ln -s /etc/nginx/sites-available/speed-reader /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### Option 2 — Serve with `serve` (Node, no Nginx needed)

```bash
npm install -g serve
npm run build
serve -s dist -l 3000
```

### Option 3 — Docker

```bash
docker build -t speed-reader .
docker run -p 80:80 speed-reader
```

(See `Dockerfile` if added — it's a simple Nginx static image.)

## Project Structure

```
src/
  components/
    TextInput.tsx   # Paste text + sample buttons
    Reader.tsx      # RSVP word display (auto RTL for Hebrew)
    Controls.tsx    # Play/Pause/Restart + WPM slider + chunk size
    ProgressBar.tsx # Clickable seek bar
    Stats.tsx       # Words read, WPM, time remaining
  hooks/
    useRSVP.ts      # Core reading engine (timer, state)
  utils/
    textUtils.ts    # Word splitting, chunking, Hebrew detection, time formatting
  App.tsx           # Root component + dark mode
  index.css         # All styles (dark/light theme vars)
```

## Useful Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build locally |
| `npx tsc --noEmit` | Type-check without building |
