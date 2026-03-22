# Speed Reading App — Implementation Plan

## Tech Stack
- **React 18** + **TypeScript** + **Vite**
- **CSS Modules** (or plain CSS) for styling — no heavy UI library needed
- Deployable to Vercel / Netlify / GitHub Pages

## Features
1. **RSVP Engine** — words flash one at a time (or in chunks) at configurable WPM
2. **Text Input** — paste text into a textarea, click "Start Reading"
3. **Auto RTL Detection** — detects Hebrew characters and switches to RTL display
4. **Controls** — play/pause, restart, WPM slider (100–1000), chunk size (1–3 words)
5. **Progress Bar** — visual indicator of position in text
6. **Reading Stats** — current WPM, words read, estimated time remaining
7. **Dark Mode** — toggle between light and dark themes
8. **Mobile Friendly** — responsive layout, works on phones and tablets

## Project Structure
```
src/
├── App.tsx                  # Main app layout, dark mode state
├── main.tsx                 # Entry point
├── index.css                # Global styles + dark mode CSS variables
├── components/
│   ├── TextInput.tsx        # Textarea for pasting text + "Start" button
│   ├── Reader.tsx           # Big centered word display (the RSVP view)
│   ├── Controls.tsx         # Play/pause, restart, WPM slider, chunk size
│   ├── ProgressBar.tsx      # Reading progress indicator
│   └── Stats.tsx            # WPM, words remaining, time estimate
├── hooks/
│   ├── useRSVP.ts           # Core engine: word splitting, timing, state
│   └── useLanguageDetect.ts # Detects Hebrew text → returns RTL/LTR direction
└── utils/
    └── textUtils.ts         # Split text into words/chunks, Hebrew detection
```

## Implementation Steps

### Step 1: Project Setup
- Initialize Vite + React + TypeScript project
- Clean up boilerplate

### Step 2: Core RSVP Engine (`useRSVP` hook)
- Split text into words (handle both English and Hebrew)
- Timer-based word advancement at configurable WPM
- Support chunk sizes (1, 2, or 3 words at a time)
- Play, pause, restart, and seek functionality

### Step 3: Language Detection (`useLanguageDetect`)
- Detect Hebrew Unicode range (U+0590–U+05FF)
- Return text direction (RTL or LTR)
- Apply `dir` attribute to reader display

### Step 4: UI Components
- **TextInput**: textarea + start button, clean layout
- **Reader**: large centered word, adjusts direction for Hebrew
- **Controls**: WPM slider, play/pause button, restart, chunk size selector
- **ProgressBar**: thin bar showing % complete
- **Stats**: words read / total, estimated time remaining

### Step 5: Dark Mode
- CSS variables for theming
- Toggle button in header
- Persist preference in localStorage

### Step 6: Styling & Polish
- Clean, minimal design focused on readability
- Large readable font for the RSVP display
- Responsive layout for mobile
- Smooth transitions

### Step 7: Build & Deploy
- Build with Vite
- Deploy to hosting platform
