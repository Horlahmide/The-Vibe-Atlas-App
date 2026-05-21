# 🌍 Vibe Atlas App — Explained Like You're 7!

## What is Vibe Atlas?

Imagine you have a **magic app** that shows you beautiful pictures based on **how you feel right now**!

- You're feeling **calm**? You see peaceful, quiet pictures.
- You're feeling **loud**? You see bright, exciting pictures.
- You're feeling **warm**? You see sunset and fire pictures.
- You're feeling **lonely**? You see quiet, misty pictures.
- You're feeling **bright**? You see colorful, happy pictures.

That's **Vibe Atlas**! It's like a mood ring, but for pictures! 🎨

---

## 📂 The Files & How They Work Together

Think of the code files like **rooms in a house**. Each room has a special job!

---

# 🏗️ PART 1: SETUP FILES (The Foundation)

## 1. `package.json` — The Recipe Card

**What it is:** A list of all the ingredients (libraries) this app needs to work.

**What's in it:**

```
"name": "vibe-atlas-app"  →  The app's name
"version": "0.0.0"        →  How old the app is
```

**The ingredients it uses:**

- **react** (^19.2.6) — A tool that helps make interactive websites
- **react-dom** (^19.2.6) — A tool that puts React stuff on the website

**The special tools (dev stuff):**

- **typescript** — A super smart helper that checks for mistakes
- **vite** — A fast builder that makes the app ready to use
- **eslint** — A teacher that tells us when code is sloppy

**Commands (like magic words):**

```
"dev"     → "vite"              Starts the app while you work
"build"   → "tsc -b && vite build" Makes the app final and ready
"lint"    → "eslint ."          Checks if code is clean
"preview" → "vite preview"      Shows what the built app looks like
```

---

## 2. `index.html` — The HTML Container

**What it is:** The webpage that holds everything!

**What it does line by line:**

```html
<!doctype html> Tells the browser "this is HTML"
<html lang="en">
  Start of the website (in English)
  <head>
    The invisible part (info about the page)
    <meta charset="UTF-8" />
    Tells the computer how to read letters
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    → Makes it look good on phones (zoom to phone size)

    <title>Vibe Atlas — Find Images That Match Your Mood</title>
    → This shows in the browser tab

    <meta name="description" content="..." />
    → Tells search engines what the app does (for Google)

    <meta property="og:title" content="..." />
    <meta property="og:description" content="..." />
    → When you share on Facebook/Twitter, this is what shows!

    <meta name="theme-color" content="#080C10" />
    → Makes the browser's top bar dark when on your phone

    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    → The tiny picture in the browser tab

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="preconnect" href="https://api.unsplash.com" />
    <link rel="preconnect" href="https://images.unsplash.com" />
    → Says "hey, we're gonna need stuff from these websites, get ready!" (makes
    it faster)
  </head>

  <body>
    The visible part (what you see)
    <a href="#main-content" class="skip-link">Skip to main content</a>
    → Secret button for people who can't see (accessibility)

    <div id="root"></div>
    → This is like a bucket. React will fill it with everything!

    <script type="module" src="/src/main.tsx"></script>
    → "Hey browser, run the React app from main.tsx!"
  </body>
</html>
```

---

## 3. `vite.config.ts` — The Build Rules

**What it is:** Instructions for how to build the app.

```typescript
import { defineConfig } from 'vite'
→  Import the configuration helper

import react, { reactCompilerPreset } from '@vitejs/plugin-react'
→  Import the React plugin (makes React work with Vite)

import babel from '@rolldown/plugin-babel'
→  Import Babel (converts fancy new JavaScript to old JavaScript)

export default defineConfig({
→  "Here are my build instructions"

  plugins: [
    react(),              → Use React
    babel({ presets: [reactCompilerPreset()] })
    → Use Babel with React compiler settings
  ],
})
```

---

# 🎨 PART 2: STYLING FILES (The Colors & Shapes)

## 4. `src/index.css` — Global Design Tokens

**What it is:** The color palette and default styles for the ENTIRE app!

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@400;500;600;700;800&display=swap');
→  Download two fancy fonts: "Inter" and "Outfit" from Google

:root {
→  These are the global design tokens (like a coloring book)

  --font-primary:  'Inter', system-ui, sans-serif;
  →  Most text uses "Inter" font

  --font-display:  'Outfit', system-ui, sans-serif;
  →  Headers and big text use "Outfit" font

  --bg-base:       #080C10;
  →  Background color is very dark (almost black)

  --text-primary:  #F0F4F8;
  →  Normal text is light blue-white

  --text-secondary: #8892A0;
  →  Secondary text is gray-blue

  --card-bg:       rgba(255, 255, 255, 0.04);
  →  Cards have a tiny bit of white mixed in (4% opaque)

  --card-border:   rgba(255, 255, 255, 0.07);
  →  Card borders are mostly invisible white

  --radius-card:   16px;
  →  Corners are rounded (16 pixels)

  --radius-button: 100px;
  →  Buttons are super rounded (pill shape)

  --transition-fast: 0.2s ease;
  →  Quick animations take 0.2 seconds

  --transition-mood: 0.45s ease;
  →  Mood color changes take 0.45 seconds (smooth!)

  --mood-accent:     #6C757D;
  --mood-glow:       rgba(108, 117, 125, 0.2);
  --mood-glow-wide:  transparent;
  --mood-bg-tone:    #080C10;
  →  These change based on your mood! Updated by JavaScript
}

*,
*::before,
*::after {
  box-sizing: border-box;  → Everything measures the same way
  margin: 0;               → No space around stuff by default
  padding: 0;              → No space inside stuff by default
}

html {
  font-size: 16px;         → Base size for text
  -webkit-text-size-adjust: 100%;  → Don't auto-zoom on iPhone
  scroll-behavior: smooth; → Scrolling is smooth, not jumpy
}

body {
  font-family: var(--font-primary);  → Use Inter font
  background-color: var(--bg-base);  → Dark background
  color: var(--text-primary);        → Light text
  line-height: 1.6;                  → Space between lines
  min-height: 100vh;                 → At least full screen height
  -webkit-font-smoothing: antialiased;  → Make text look better on Mac
  -moz-osx-font-smoothing: grayscale;   → Make text look better on Firefox

  background-image:
    radial-gradient(ellipse at 20% 10%, rgba(255,255,255,0.015) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 90%, rgba(255,255,255,0.01)  0%, transparent 60%);
  →  Subtle glowing circles in background (very faint)
}

#root {
  width: 100%;     → Take full width
  min-height: 100vh; → At least full screen height
}

h1, h2, h3, h4 {
  font-family: var(--font-display);  → Headers use Outfit
  font-weight: 700;                  → Extra bold
  line-height: 1.2;                  → Closer together
  color: var(--text-primary);        → Light color
}

a {
  color: inherit;        → Use parent's color
  text-decoration: none; → No underline
}

button {
  font-family: var(--font-display);  → Buttons use Outfit font
}
```

---

# 🧠 PART 3: DATA TYPES (The Rules)

## 5. `src/types/index.ts` — The Shape of Everything

**What it is:** TypeScript definitions that tell us what data looks like.

```typescript
// ─── Mood ────────────────────────────────────────────────────────────
export type Mood = 'calm' | 'loud' | 'warm' | 'lonely' | 'bright';
→  A Mood is ONLY one of these 5 words. Nothing else allowed!

export const MOODS: Mood[] = ['calm', 'loud', 'warm', 'lonely', 'bright'];
→  Here's a list of all moods

// ─── Search keywords sent to Unsplash per mood ────────────────────
export const MOOD_KEYWORDS: Record<Mood, string> = {
→  A dictionary: each mood points to search words

  calm:   'calm peaceful nature serene',
  →  When you pick "calm", search for these words

  loud:   'electric neon city loud music',
  warm:   'warm golden sunset cozy fire',
  lonely: 'lonely empty quiet solitude fog',
  bright: 'bright colorful sunshine vibrant joy',
};

// ─── Image Result ──────────────────────────────────────────────
export interface ImageResult {
→  This is the shape of one image card

  id: string;                  → Unique name for this image
  url: string;                 → Where to download the image from
  fullUrl: string;             → Link to Unsplash page
  photographerName: string;    → Who took the photo
  photographerUrl: string;     → Link to photographer's profile
  description: string;         → Description (for accessibility)
  blurHash?: string;           → Optional: blurry preview while loading
};

// ─── Fetch Status ──────────────────────────────────────────────
export type FetchStatus = 'idle' | 'loading' | 'success' | 'error';
→  4 states: waiting → downloading → done or oops!

// ─── Hook State ──────────────────────────────────────────────
export interface MoodState {
→  This holds all the app's information

  status: FetchStatus;         → What's happening right now
  images: ImageResult[];       → List of images we got
  activeMood: Mood | null;     → Which mood is selected (or none)
  error: string | null;        → Error message (or none)
};

// ─── Reducer Actions ─────────────────────────────────────────
export type MoodAction =
→  Different things that can happen:

  | { type: 'FETCH_START'; mood: Mood }
    → "Start downloading images for this mood"

  | { type: 'FETCH_SUCCESS'; images: ImageResult[] }
    → "Done! Here are the images"

  | { type: 'FETCH_ERROR'; error: string }
    → "Oops, something went wrong. Here's why"

  | { type: 'SET_CACHED'; mood: Mood; images: ImageResult[] };
    → "Show images from memory, no need to download";
```

---

# ⚙️ PART 4: THE SMART PARTS (Logic)

## 6. `src/api/images.ts` — Talking to Unsplash

**What it is:** The part that talks to the Unsplash website to get pictures!

```typescript
import type { Mood, ImageResult } from '../types';
import { MOOD_KEYWORDS } from '../types';
→  Import the Mood type and keywords

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY as string;
→  Get the secret code to talk to Unsplash (stored in .env file)
→  This is like a password!

const BASE_URL = 'https://api.unsplash.com';
→  The address of the Unsplash computer we talk to

const RESULTS_PER_MOOD = 5;
→  Get 5 pictures per mood

const TIMEOUT_MS = 8000;
→  If Unsplash takes more than 8 seconds, give up!

// ─── Guard: catch missing API key early ──────────────────────
function assertApiKey(): void {
→  Check if we have the secret key

  if (!ACCESS_KEY) {
    throw new Error(
      '[Vibe Atlas] Missing VITE_UNSPLASH_ACCESS_KEY in your .env file.\n' +
      'Get a free key at https://unsplash.com/developers'
    );
  }
  →  If no key, scream at the developer!
}

// ─── Shape the raw Unsplash response ──────────────────────────
function mapToImageResult(photo: any): ImageResult {
→  Convert Unsplash's format into our format

  return {
    id:               photo.id,
    →  Use Unsplash's ID number

    url:              photo.urls?.regular ?? photo.urls?.small,
    →  Get the regular size image, or the small one if not available
    →  (?? means "use this if the other one is empty")

    fullUrl:          photo.links?.html,
    →  Get the Unsplash page URL

    photographerName: photo.user?.name ?? 'Unknown',
    →  Get photographer's name, or say "Unknown" if missing

    photographerUrl:  photo.user?.links?.html ?? 'https://unsplash.com',
    →  Get their profile link

    description:      photo.alt_description ?? photo.description ?? 'A mood image',
    →  Get description, or use other info, or default text

    blurHash:         photo.blur_hash,
    →  Get blur hash (optional preview)
  };
}

// ─── Timeout wrapper ──────────────────────────────────────────
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
→  This function wraps a promise (a future task) and gives it a time limit

  const timeout = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error('Request timed out. Please try again.')), ms)
  );
  →  Create a promise that will fail after `ms` milliseconds

  return Promise.race([promise, timeout]);
  →  Race them! Whoever finishes first wins!
  →  If timeout finishes first, error out
}

// ─── Main fetch function ──────────────────────────────────────
export async function fetchImages(
  mood: Mood,
  signal: AbortSignal
): Promise<ImageResult[]> {
→  Download images from Unsplash based on mood
→  signal: lets us cancel this if user changes mood

  assertApiKey();
  →  Make sure we have the secret key

  const query = encodeURIComponent(MOOD_KEYWORDS[mood]);
  →  Convert mood keywords to internet-safe format
  →  Example: "calm peaceful nature serene" → "calm%20peaceful%20nature%20serene"

  const url = `${BASE_URL}/search/photos?query=${query}&per_page=${RESULTS_PER_MOOD}&orientation=landscape`;
  →  Build the complete URL:
  →  https://api.unsplash.com/search/photos?query=calm%20peaceful%20nature%20serene&per_page=5&orientation=landscape
  →  This means: "Search for these words, give me 5 results, landscape orientation"

  const fetchPromise = fetch(url, {
  →  Send the request

    signal,
    →  If user cancels, this will cancel too

    headers: {
      Authorization: `Client-ID ${ACCESS_KEY}`,
      →  Send our secret key with the request

      'Accept-Version': 'v1',
      →  Use version 1 of the API
    },
  }).then(async (res) => {
  →  When we get a response...

    if (!res.ok) {
      →  If the response is NOT okay (error)

      if (res.status === 401) throw new Error('Invalid Unsplash API key. Check your .env file.');
      →  401 = "Bad password!"

      if (res.status === 403) throw new Error('Rate limit reached. Please wait a moment.');
      →  403 = "You asked too many times! Wait please!"

      throw new Error(`Unsplash returned ${res.status}. Please try again.`);
      →  Some other error
    }

    const data = await res.json();
    →  Convert the response to readable information

    if (!data.results || data.results.length === 0) {
      throw new Error('No images found for this mood. Try again.');
      →  Unsplash didn't find any pictures!
    }

    return data.results.map(mapToImageResult) as ImageResult[];
    →  Convert each image into our format and return
  });

  return withTimeout(fetchPromise, TIMEOUT_MS);
  →  Add a time limit to the whole request
}
```

---

## 7. `src/hooks/useMoodImages.ts` — The Brain (State Management)

**What it is:** A React Hook that manages all the app's memory!

```typescript
import { useReducer, useRef, useCallback } from 'react';
import type { Mood, MoodState, MoodAction, ImageResult } from '../types';
import { fetchImages } from '../api/images';
→  Import everything we need

// ─── Initial State ────────────────────────────────────────────
const initialState: MoodState = {
→  When the app first starts:

  status:     'idle',
  →  Not doing anything yet

  images:     [],
  →  No images yet

  activeMood: null,
  →  No mood selected

  error:      null,
  →  No errors yet
};

// ─── Reducer — predictable state transitions only ─────────────
function moodReducer(state: MoodState, action: MoodAction): MoodState {
→  A reducer is like a traffic light for the app's state
→  It takes the current state + an action → returns new state

  switch (action.type) {
    case 'FETCH_START':
      →  User clicked a mood, start downloading

      return {
        ...state,                     → Keep everything from before
        status: 'loading',            → Now we're downloading
        activeMood: action.mood,      → Remember which mood
        images: [],                   → Clear old images
        error: null                   → Clear old errors
      };

    case 'FETCH_SUCCESS':
      →  Downloaded successfully!

      return {
        ...state,
        status: 'success',            → Done!
        images: action.images,        → Store the images
        error: null                   → No errors
      };

    case 'FETCH_ERROR':
      →  Oops, something went wrong

      return {
        ...state,
        status: 'error',              → Show error state
        error: action.error           → Store error message
      };

    case 'SET_CACHED':
      →  We already have these images, show them instantly!

      return {
        ...state,
        status: 'success',
        activeMood: action.mood,
        images: action.images,
        error: null
      };

    default:
      return state;
      →  If something weird happens, do nothing
  }
}

// ─── Hook Return Type ─────────────────────────────────────────
export interface UseMoodImagesReturn {
→  This is what the hook gives back to components

  status:      MoodState['status'];       → Are we loading/done/error?
  images:      ImageResult[];             → The pictures
  activeMood:  Mood | null;               → Which mood is picked?
  error:       string | null;             → Error message?
  selectMood:  (mood: Mood) => void;      → Function to pick a mood
  retry:       () => void;                → Function to try again
};

// ─── useMoodImages ────────────────────────────────────────────
export function useMoodImages(): UseMoodImagesReturn {
→  The main hook function

  const [state, dispatch] = useReducer(moodReducer, initialState);
  →  Create state + dispatch function
  →  dispatch sends actions to the reducer

  // Session-level cache: Map<Mood, ImageResult[]>
  const cache = useRef<Map<Mood, ImageResult[]>>(new Map());
  →  Remember images for each mood (while the app is open)
  →  useRef means it won't cause re-renders when it changes
  →  It's like sticky notes on the wall

  // Holds the AbortController for any in-flight request
  const abortRef = useRef<AbortController | null>(null);
  →  This lets us cancel downloads if user changes mood
  →  Like saying "never mind, stop downloading!"

  // ─── Core fetch runner ───────────────────────────────────
  const runFetch = useCallback(async (mood: Mood) => {
  →  This function downloads images from Unsplash
  →  useCallback makes sure it doesn't change every render

    // 1. Kill any existing in-flight request
    abortRef.current?.abort();
    →  Cancel any old download

    abortRef.current = new AbortController();
    →  Create a new cancel button

    dispatch({ type: 'FETCH_START', mood });
    →  Tell the brain: "Start downloading for this mood"

    try {
      const images = await fetchImages(mood, abortRef.current.signal);
      →  Download from Unsplash (wait for it to finish)
      →  signal: if user changes mood, cancel this

      // 2. Store result in session cache before updating state
      cache.current.set(mood, images);
      →  Remember these images for this mood

      dispatch({ type: 'FETCH_SUCCESS', images });
      →  Tell the brain: "Got the images!"

    } catch (err) {
      →  If something went wrong...

      // 3. AbortError = user changed mood — silently ignore
      if (err instanceof Error && err.name === 'AbortError') return;
      →  User changed mood, so stop → don't show an error

      // 4. Real error — show error state
      const message = err instanceof Error
        ? err.message
        : 'Something went wrong. Please try again.';
      →  Get the error message, or use default

      dispatch({ type: 'FETCH_ERROR', error: message });
      →  Tell the brain: "We have an error"
    }
  }, []);

  // ─── selectMood: called when user clicks a mood button ───
  const selectMood = useCallback((mood: Mood) => {
  →  User clicked a mood button
  →  useCallback keeps this function stable

    // No-op guard: same mood, not in error state → do nothing
    if (mood === state.activeMood && state.status !== 'error') return;
    →  If already selected and no error, don't do anything

    // Cache hit → instant display, no network call
    const cached = cache.current.get(mood);
    →  Do we already have these images?

    if (cached) {
      abortRef.current?.abort();
      →  Cancel any downloading

      dispatch({ type: 'SET_CACHED', mood, images: cached });
      →  Show the cached images instantly!

      return;
    }

    // Cache miss → fetch from Unsplash
    runFetch(mood);
    →  We don't have these images, download them
  }, [state.activeMood, state.status, runFetch]);

  // ─── retry: clears cache entry and re-fetches ────────────
  const retry = useCallback(() => {
  →  User clicked "Try Again" button

    if (!state.activeMood) return;
    →  If no mood selected, do nothing

    // Remove the bad cache entry
    cache.current.delete(state.activeMood);
    →  Forget the bad images

    runFetch(state.activeMood);
    →  Download again
  }, [state.activeMood, runFetch]);

  return {
    status:     state.status,
    images:     state.images,
    activeMood: state.activeMood,
    error:      state.error,
    selectMood,
    retry,
  };
  →  Give these to the React components
}
```

---

# 🎨 PART 5: COMPONENTS (The Visible Parts)

Think of components like LEGO blocks. We build big things from small blocks!

---

## 8. `src/components/MoodBar/MoodBar.tsx` — Pick Your Mood

**What it is:** The button row that lets you pick your mood!

```typescript
import type { Mood } from '../../types';
import { MOODS } from '../../types';
import styles from './MoodBar.module.css';
→  Import types and CSS

// Emoji accent per mood for personality
const MOOD_EMOJI: Record<Mood, string> = {
→  Each mood has a fun emoji!

  calm:   '🌊',     → Ocean = calm
  loud:   '⚡',     → Lightning = loud
  warm:   '🔥',     → Fire = warm
  lonely: '🌫️',     → Fog = lonely
  bright: '☀️',     → Sun = bright
};

interface MoodBarProps {
→  What information does this component need?

  activeMood:  Mood | null;     → Which mood is selected?
  onSelect:    (mood: Mood) => void;  → Function when user picks mood
  isLoading:   boolean;         → Is it downloading?
};

export function MoodBar({ activeMood, onSelect, isLoading }: MoodBarProps) {
→  Create the mood bar component

  return (
    <nav className={styles.moodBar} aria-label="Mood selector">
    →  Navigation area with accessibility label

      <p className={styles.label}>How are you feeling?</p>
      →  Text asking the question

      <div className={styles.buttonRow} role="group" aria-label="Select a mood">
      →  Container for buttons

        {MOODS.map((mood) => {
        →  For each mood (calm, loud, warm, lonely, bright)...

          const isActive = mood === activeMood;
          →  Is this mood currently selected?

          return (
            <button
              key={mood}
              →  Special key for React

              id={`mood-btn-${mood}`}
              →  Unique ID (mood-btn-calm, etc)

              className={`${styles.moodButton} ${isActive ? styles.active : ''}`}
              →  Add "active" class if selected

              onClick={() => onSelect(mood)}
              →  When clicked, tell parent: pick this mood

              aria-pressed={isActive}
              →  For accessibility, tell screen readers if it's pressed

              aria-label={`Show ${calm} images`}
              →  Accessibility: what this button does

              disabled={isLoading}
              →  Disable buttons while downloading (no spam!)

              data-mood={mood}
              →  Store the mood as data for CSS
            >
              <span className={styles.emoji} aria-hidden="true">
              →  Show emoji (hide from screen readers)

                {MOOD_EMOJI[mood]}
              </span>

              <span className={styles.moodName}>{mood}</span>
              →  Show mood name (calm, loud, etc)

              {isActive && (
              →  If this is the active mood...

                <span className={styles.activeDot} aria-hidden="true" />
                →  Show a little dot
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
```

---

## 9. `src/components/MoodBar/MoodBar.module.css` — Make Mood Buttons Pretty

**What it is:** CSS styling for the mood button bar!

```css
.moodBar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 2rem 1rem 1.5rem;
  →  Vertical layout, centered, with spacing
}

.label {
  font-family: var(--font-display);  → Use Outfit font
  font-size: 0.875rem;               → Small text
  font-weight: 500;                  → Medium weight
  letter-spacing: 0.12em;            → Spaced out letters
  text-transform: uppercase;         → ALL CAPS
  color: var(--text-secondary);      → Gray text
  margin: 0;
}

.buttonRow {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  justify-content: center;
  →  Horizontal row of buttons, wrap on small screens
}

/* ─── Base button ──────────────────────────────────────────── */
.moodButton {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.4rem;
  border-radius: var(--radius-button);     → Pill shape
  border: 1.5px solid var(--card-border);
  background: var(--card-bg);              → Slightly transparent
  color: var(--text-secondary);            → Gray text
  font-family: var(--font-display);        → Outfit font
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  cursor: pointer;

  transition:
    color var(--transition-fast),         → Quick color change
    border-color var(--transition-fast),  → Quick border change
    background var(--transition-fast),
    box-shadow var(--transition-fast),
    transform var(--transition-fast);     → Quick movement

  -webkit-tap-highlight-color: transparent;  → No flash on tap (mobile)
  outline: none;
}

.moodButton:hover:not(:disabled) {
→  When you hover (mouse over) and button is NOT disabled

  color: var(--text-primary);           → Bright text
  border-color: var(--mood-accent);     → Mood color border
  background: rgba(255, 255, 255, 0.07); → Slightly brighter
  box-shadow: 0 0 16px var(--mood-glow); → Glowing effect!
  transform: translateY(-2px);          → Lift up 2 pixels
}

.moodButton:focus-visible {
→  When keyboard user focuses on button

  outline: 2px solid var(--mood-accent);  → Colored outline
  outline-offset: 3px;                    → Space around outline
}

.moodButton:disabled {
→  When button is disabled

  opacity: 0.45;         → Make it faded
  cursor: not-allowed;   → Cursor changes (stop sign)
  transform: none;       → Don't lift up
}

/* ─── Active state ───────────────────────────────────────────── */
.moodButton.active {
→  When the mood is selected

  color: var(--text-primary);           → Bright white text
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.1) 0%,       → Top-left lighter
    rgba(255, 255, 255, 0.04) 100%      → Bottom-right darker
  );
  →  Subtle gradient

  border-color: var(--mood-accent);     → Mood color border
  box-shadow:
    0 0 20px var(--mood-glow),         → Close glow
    0 0 40px var(--mood-glow-wide, transparent),  → Far glow
    inset 0 1px 0 rgba(255, 255, 255, 0.12);     → Inside shine
}

.moodButton.active .moodName {
  color: var(--mood-accent);  → Mood name is colored
}

.emoji {
  font-size: 1rem;
  line-height: 1;
  →  Emoji is 1em tall, centered
}

.moodName {
  text-transform: capitalize;  → Capitalize first letter
  transition: color var(--transition-fast);
}

/* ─── Active dot indicator ────────────────────────────────── */
→  (Continued in next part)
```

---

## 10. `src/components/ImageGrid/ImageGrid.tsx` — Show the Pictures

**What it is:** The container that shows images based on app status!

```typescript
import type { FetchStatus, ImageResult } from '../../types';
import { ImageCard } from '../ImageCard/ImageCard';
import { SkeletonCard } from '../SkeletonCard/SkeletonCard';
import { ErrorState } from '../ErrorState/ErrorState';
import styles from './ImageGrid.module.css';
→  Import everything needed

const CARD_COUNT = 5;
→  Show 5 image cards

interface ImageGridProps {
→  What does this component need?

  status:  FetchStatus;           → idle, loading, success, or error?
  images:  ImageResult[];         → List of images
  error:   string | null;         → Error message?
  onRetry: () => void;            → Retry function
};

export function ImageGrid({ status, images, error, onRetry }: ImageGridProps) {
→  Create the grid component

  return (
    <section
      className={styles.gridSection}
      aria-label="Mood images"
      →  Accessibility label for screen readers

      aria-live="polite"
      →  Tell screen readers about new images

      aria-busy={status === 'loading'}
      →  Tell screen readers we're loading
    >
      {/* ── Idle (no mood selected yet) ── */}
      {status === 'idle' && (
      →  If app just started, show this:

        <div className={styles.idleState} aria-label="Pick a mood to begin">
          <span className={styles.idleIcon} aria-hidden="true">🎨</span>
          <p className={styles.idleText}>Pick a mood above to discover your vibe</p>
        </div>
      )}

      {/* ── Loading: 5 skeleton shimmer cards ── */}
      {status === 'loading' && (
      →  While downloading, show fake cards

        <div className={styles.grid}>
          {Array.from({ length: CARD_COUNT }, (_, i) => (
          →  Create 5 skeleton cards

            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* ── Error state ── */}
      {status === 'error' && (
      →  If something went wrong, show this

        <div className={styles.grid}>
          <ErrorState message={error ?? 'Something went wrong.'} onRetry={onRetry} />
          →  Show error message + Try Again button
        </div>
      )}

      {/* ── Success: 5 image cards ── */}
      {status === 'success' && images.length > 0 && (
      →  If we got images, show them!

        <div className={styles.grid}>
          {images.map((image, index) => (
          →  For each image...

            <ImageCard key={image.id} image={image} index={index} />
            →  Create an image card
            →  index is used for staggered animation
          ))}
        </div>
      )}

      {/* ── Success but zero results ── */}
      {status === 'success' && images.length === 0 && (
      →  If we got success but NO images

        <div className={styles.idleState}>
          <span className={styles.idleIcon} aria-hidden="true">🔍</span>
          <p className={styles.idleText}>No images found for this mood. Try another.</p>
        </div>
      )}
    </section>
  );
}
```

---

## 11. `src/components/ImageGrid/ImageGrid.module.css` — Grid Layout

**What it is:** CSS for the image grid layout!

```css
.gridSection {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 1.5rem 4rem;
  →  Full width, max 1200px, centered, with padding
}

/* ─── Image grid layout ─────────────────────────────────────── */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);  → 3 equal columns
  grid-template-rows: auto auto;          → 2 rows
  gap: 1rem;                              → Space between cards
  →  5 cards: first row 3, second row 2 (like magazine layout!)
}

/* Last 2 cards span the bottom row centered */
.grid > *:nth-child(4) {
  grid-column: 1 / 2;
  →  Card 4 goes in column 1
}

.grid > *:nth-child(5) {
  grid-column: 2 / 3;
  →  Card 5 goes in column 2
}

/* Error state spans full width */
.grid > [role="alert"],
.grid > div:only-child {
  grid-column: 1 / -1;
  →  Error message takes full width
}

/* ─── Idle / empty state ─────────────────────────────────── */
.idleState {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 5rem 2rem;
  text-align: center;
  animation: fadeIn 0.5s ease;
  →  Centered vertical layout with fade animation
}

.idleIcon {
  font-size: 3.5rem;
  line-height: 1;
  filter: drop-shadow(0 0 20px var(--mood-glow, rgba(255,255,255,0.1)));
  animation: float 3s ease-in-out infinite;
  →  Big emoji that floats up and down
}

.idleText {
  font-family: var(--font-display);
  font-size: 1rem;
  color: var(--text-secondary);
  margin: 0;
  max-width: 320px;
  line-height: 1.6;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  →  Start and end at normal position

  50%       { transform: translateY(-10px); }
  →  Middle: float up 10px
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  →  Fade in and slide up

  to   { opacity: 1; transform: translateY(0); }
}

/* ─── Responsive ──────────────────────────────────────────── */
@media (max-width: 900px) {
→  On tablets, change layout

  .grid {
    grid-template-columns: repeat(2, 1fr);  → 2 columns instead of 3
  }

  .grid > *:nth-child(4),
  .grid > *:nth-child(5) {
    grid-column: auto;
    →  Let cards flow naturally
  }
}

@media (max-width: 540px) {
→  On phones, change layout again

  .grid {
    grid-template-columns: 1fr;  → 1 column (vertical stack)
  }

  .gridSection {
    padding: 0.75rem 1rem 3rem;  → Less padding on phones
  }
}
```

---

## 12. `src/components/ImageCard/ImageCard.tsx` — One Image Card

**What it is:** A single image with photographer credit!

```typescript
import { useState } from 'react';
import type { ImageResult } from '../../types';
import styles from './ImageCard.module.css';
→  Import React hook and CSS

interface ImageCardProps {
→  What this card needs

  image: ImageResult;   → The image data
  index: number;        → Position in the list (0, 1, 2, 3, 4)
};

export function ImageCard({ image, index }: ImageCardProps) {
→  Create the image card

  const [imgLoaded, setImgLoaded] = useState(false);
  →  Track: has the image finished loading?

  const [imgError, setImgError] = useState(false);
  →  Track: did the image fail to load?

  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${index * 80}ms` }}
      →  Delay animation based on position
      →  Card 0: no delay
      →  Card 1: 80ms delay
      →  Card 2: 160ms delay
      →  This makes them appear one by one!

      aria-label={`Photo by ${image.photographerName}`}
      →  Accessibility: describe the card
    >
      {/* ── Broken image fallback ── */}
      {imgError ? (
      →  If image failed to load

        <div className={styles.fallback} aria-label="Image unavailable">
          <span className={styles.fallbackIcon} aria-hidden="true">🖼️</span>
          <span className={styles.fallbackText}>Image unavailable</span>
        </div>
      ) : (
      →  Otherwise, show the image

        <>
          {/* ── Blur placeholder while image loads ── */}
          {!imgLoaded && <div className={styles.imagePlaceholder} />}
          →  Show a placeholder while waiting

          <img
            src={image.url}
            →  Image URL from Unsplash

            alt={image.description}
            →  Alt text for screen readers and if image breaks

            className={`${styles.image} ${imgLoaded ? styles.imageVisible : ''}`}
            →  Add imageVisible class when loaded

            onLoad={() => setImgLoaded(true)}
            →  When image finishes loading, show it!

            onError={() => setImgError(true)}
            →  If image fails, show fallback

            loading="lazy"
            →  Don't load until we scroll near it

            decoding="async"
            →  Don't block rendering while decoding image
          />
        </>
      )}

      {/* ── Hover overlay with photographer credit ── */}
      <div className={styles.overlay} aria-hidden="true">
      →  Shows on hover (hidden from screen readers)

        <div className={styles.overlayContent}>
          <p className={styles.description}>{image.description}</p>
          →  Show image description

          <a
            href={image.photographerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.credit}
            aria-label={`Photo by ${image.photographerName} on Unsplash`}

            onClick={(e) => e.stopPropagation()}
            →  Don't click the card when you click this link
          >
            📷 {image.photographerName}
            →  Show photographer's name with camera emoji
          </a>
        </div>
      </div>

      {/* ── Unsplash required link ── */}
      <a
        href={image.fullUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.unsplashLink}
        aria-label={`View full photo by ${image.photographerName} on Unsplash`}
        tabIndex={0}
        →  Link to full image on Unsplash (required by their license)
      >
        <span className={styles.srOnly}>View on Unsplash</span>
      </a>
    </article>
  );
}
```

---

## 13. `src/components/ImageCard/ImageCard.module.css` — Card Styling

**What it is:** Beautiful styles for image cards!

```css
.card {
  position: relative;
  border-radius: var(--radius-card);  → Rounded corners
  overflow: hidden;                   → Hide image overflow
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  aspect-ratio: 4 / 3;               → 4:3 ratio (like old TVs)
  cursor: pointer;
  animation: cardEntrance 0.5s ease both;
  →  Fade in + slide up animation

  transition: transform 0.3s ease, box-shadow 0.3s ease;
  →  Smooth changes to movement and shadow
}

.card:hover {
→  When mouse hovers

  transform: translateY(-6px) scale(1.01);
  →  Move up 6px and grow slightly

  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.5),   → Shadow below
    0 0 0 1px var(--mood-accent),     → Thin mood-colored line
    0 0 30px var(--mood-glow);        → Glow
}

.card:focus-within {
→  When any element inside the card has focus

  outline: 2px solid var(--mood-accent);
  outline-offset: 3px;
}

/* ─── Image ────────────────────────────────────────────── */
.imagePlaceholder {
  position: absolute;
  inset: 0;
  →  Fill the entire card

  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.04) 0%,
    rgba(255, 255, 255, 0.02) 100%
  );
  animation: pulse 1.8s ease-in-out infinite;
  →  Pulse animation while loading
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
  →  Fade in and out
}

.image {
  position: absolute;
  inset: 0;              → Fill card
  width: 100%;
  height: 100%;
  object-fit: cover;     → Crop to fill (no stretching)
  opacity: 0;            → Hidden at first
  transition: opacity 0.5s ease;
}

.imageVisible {
  opacity: 1;
  →  Fade in when loaded
}

/* ─── Hover overlay ───────────────────────────────────── */
.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.85) 0%,    → Dark at bottom
    rgba(0, 0, 0, 0.2) 50%,
    transparent 100%            → Transparent at top
  );
  opacity: 0;            → Hidden
  transition: opacity 0.3s ease;
  display: flex;
  align-items: flex-end;
  →  Put content at bottom
}

.card:hover .overlay {
  opacity: 1;
  →  Show on hover
}

.overlayContent {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  transform: translateY(8px);    → Start low
  transition: transform 0.3s ease;
}

.card:hover .overlayContent {
  transform: translateY(0);
  →  Slide up on hover
}

.description {
  font-family: var(--font-primary);
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;        → Max 2 lines
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-transform: capitalize;
}

.credit {
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--mood-accent);
  text-decoration: none;
  transition: opacity 0.2s ease;
  width: fit-content;
}

.credit:hover {
  opacity: 0.8;
  text-decoration: underline;
}

/* ─── Full card link ──────────────────────────────────── */
.unsplashLink {
  position: absolute;
  inset: 0;
  →  Cover entire card

  z-index: 1;
  →  Above image but below credit link
}

/* ─── Broken image fallback ───────────────────────────── */
.fallback {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.03);
}

.fallbackIcon {
  font-size: 2rem;
  opacity: 0.4;
}

.fallbackText {
  font-family: var(--font-primary);
  font-size: 0.75rem;
  color: var(--text-secondary);
}

/* ─── Screen reader only ───────────────────────────── */
.srOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
  →  Invisible to sighted users but readable by screen readers
}
```

---

## 14. `src/components/SkeletonCard/SkeletonCard.tsx` — Loading Animation

**What it is:** A fake card that shows while loading!

```typescript
import styles from './SkeletonCard.module.css';
→  Import CSS

export function SkeletonCard() {
→  Create skeleton card

  return (
    <div
      className={styles.skeleton}
      role="img"
      →  Accessibility: treat as image

      aria-label="Loading image..."
      →  Tell screen readers what this is

      aria-busy="true"
      →  Tell screen readers we're loading
    >
      <div className={styles.shimmer} />
      →  Animated shimmer effect (like a wave)

      <div className={styles.info}>
        →  Bottom info section

        <div className={styles.skeletonLine} style={{ width: '60%' }} />
        →  Fake text line (60% width)

        <div className={styles.skeletonLine} style={{ width: '40%' }} />
        →  Another fake text line (40% width)
      </div>
    </div>
  );
}
```

---

## 15. `src/components/SkeletonCard/SkeletonCard.module.css` — Shimmer Animation

**What it is:** CSS for loading skeleton!

```css
.skeleton {
  position: relative;
  border-radius: var(--radius-card);
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  aspect-ratio: 4 / 3;
  animation: cardEntrance 0.4s ease both;
}

/* ─── Shimmer sweep ─────────────────────────────────── */
.shimmer {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    105deg,
    transparent 40%,
    rgba(255, 255, 255, 0.06) 50%,
    transparent 60%
  );
  background-size: 200% 100%;
  animation: shimmerSweep 1.6s ease-in-out infinite;
  →  Light sweep that repeats forever
}

@keyframes shimmerSweep {
  0%   { background-position: 200% center; }
  →  Wave starts off-screen right

  100% { background-position: -200% center; }
  →  Wave ends off-screen left
  →  Creates left-to-right sweep effect!
}

/* ─── Bottom info strip ────────────────────────────── */
.info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.skeletonLine {
  height: 10px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.06);
  animation: shimmerSweep 1.6s ease-in-out infinite;
  background-size: 200% 100%;
  →  Text lines also shimmer
}

.skeletonLine:last-child {
  animation-delay: 0.2s;
  →  Second line shimmers slightly later
}

@keyframes cardEntrance {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
  →  Fade in and slide up
}
```

---

## 16. `src/components/ErrorState/ErrorState.tsx` — Oops! Error Screen

**What it is:** Shows when something goes wrong!

```typescript
import styles from './ErrorState.module.css';
→  Import CSS

interface ErrorStateProps {
→  What this component needs

  message: string;     → Error message to show
  onRetry: () => void; → Function when user clicks Try Again
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
→  Create error component

  return (
    <div className={styles.container} role="alert" aria-live="assertive">
    →  Alert role: tell screen readers this is important!

      <div className={styles.iconWrapper} aria-hidden="true">
        <span className={styles.icon}>⚠️</span>
        →  Warning emoji

        <div className={styles.iconGlow} />
        →  Glowing effect behind emoji
      </div>

      <div className={styles.textGroup}>
        <h2 className={styles.title}>Something went wrong</h2>
        <p className={styles.message}>{message}</p>
        →  Show the error message
      </div>

      <button
        id="retry-button"
        className={styles.retryButton}
        onClick={onRetry}
        aria-label="Retry fetching images"
      >
        <span className={styles.retryIcon} aria-hidden="true">↺</span>
        →  Rotation emoji

        Try Again
      </button>
    </div>
  );
}
```

---

## 17. `src/components/ErrorState/ErrorState.module.css` — Error Styling

**What it is:** Pretty error state CSS!

```css
.container {
  grid-column: 1 / -1;  → Span full width of grid
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
  padding: 4rem 2rem;
  text-align: center;
  animation: fadeIn 0.4s ease;
}

/* ─── Icon ──────────────────────────────────────────── */
.iconWrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon {
  font-size: 3rem;
  line-height: 1;
  position: relative;
  z-index: 1;
  animation: iconBounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  →  Bouncy animation when appears
}

.iconGlow {
  position: absolute;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(255, 80, 80, 0.2) 0%,  → Red glow
    transparent 70%
  );
  animation: glowPulse 2s ease-in-out infinite;
  →  Pulsing glow
}

@keyframes iconBounce {
  from { transform: scale(0.5); opacity: 0; }
  to   { transform: scale(1);   opacity: 1; }
}

@keyframes glowPulse {
  0%, 100% { transform: scale(1);   opacity: 0.8; }
  50%       { transform: scale(1.3); opacity: 0.3; }
  →  Pulse in and out
}

/* ─── Text ──────────────────────────────────────────── */
.textGroup {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 380px;
}

.title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.message {
  font-family: var(--font-primary);
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin: 0;
  line-height: 1.6;
}

/* ─── Retry button ──────────────────────────────────── */
.retryButton {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1.75rem;
  border-radius: var(--radius-button);
  border: 1.5px solid var(--mood-accent);
  background: transparent;
  color: var(--mood-accent);
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background var(--transition-fast), box-shadow var(--transition-fast), transform var(--transition-fast);
  outline: none;
}

.retryButton:hover {
  background: rgba(255, 255, 255, 0.06);
  box-shadow: 0 0 20px var(--mood-glow);
  transform: translateY(-2px);
  →  Lift up on hover with glow
}
```

---

## 18. `src/App.module.css` — Main App Styling

**What it is:** Styling for the main layout!

```css
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  overflow-x: hidden;
  →  Vertical layout, no horizontal scroll
}

/* ─── Ambient background glow ──────────────────────── */
.ambientBg {
  position: fixed;
  top: -20%;
  left: 50%;
  transform: translateX(-50%);
  width: 800px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(
    ellipse at center,
    var(--mood-glow-wide, transparent) 0%,
    transparent 70%
  );
  pointer-events: none;  → Can't click it
  z-index: 0;            → Behind everything
  transition: background 0.6s ease;
  filter: blur(40px);    → Very blurry glow
  →  Big glowing circle that changes with mood!
}

/* ─── Header ────────────────────────────────────────── */
.header {
  position: relative;
  z-index: 1;            → In front of background
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 3rem 1.5rem 1rem;
  text-align: center;
}

.logoGroup {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.logoIcon {
  font-size: 2rem;
  line-height: 1;
  filter: drop-shadow(0 0 12px var(--mood-glow));
  transition: filter var(--transition-mood);
  animation: spinIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  →  Spinning entrance animation
}

.logo {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3rem);
  →  Responsive: 2rem on small, 3rem on large

  font-weight: 800;
  color: var(--text-primary);
  margin: 0;
  letter-spacing: -0.02em;
  line-height: 1;
}

.logoAccent {
  color: var(--mood-accent);
  transition: color var(--transition-mood);
  text-shadow: 0 0 30px var(--mood-glow);
  →  "Atlas" part changes with mood color!
}

.tagline {
  font-family: var(--font-primary);
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin: 0;
  max-width: 340px;
  line-height: 1.5;
}

/* ─── Main content ──────────────────────────────────── */
main {
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* ─── Mood divider ──────────────────────────────────── */
.moodDivider {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  max-width: 1200px;
  padding: 0 1.5rem;
  margin: 0.5rem 0 0.25rem;
  animation: fadeIn 0.35s ease;
}

.dividerLine {
  flex: 1;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--mood-accent),
    transparent
  );
  opacity: 0.3;
  transition: background var(--transition-mood);
  →  Gradient line that changes with mood
}

.moodLabel {
  font-family: var(--font-display);
  font-size: 0.78rem;
  color: var(--text-secondary);
  white-space: nowrap;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.moodLabel strong {
  color: var(--mood-accent);
  transition: color var(--transition-mood);
  text-transform: capitalize;
  →  "Showing **calm** vibes"
}

/* ─── Footer ────────────────────────────────────────── */
.footer {
  position: relative;
  z-index: 1;
  padding: 1.5rem;
  margin-top: auto;
  text-align: center;
}

.footer p {
  font-family: var(--font-primary);
  font-size: 0.78rem;
  color: var(--text-secondary);
  margin: 0;
  opacity: 0.6;
}

.unsplashCredit {
  color: var(--mood-accent);
  text-decoration: none;
}
```

---

## 19. `src/App.tsx` — The Main App Component

**What it is:** The heart of the app! Ties everything together!

```typescript
import { useEffect } from 'react';
import { useMoodImages } from './hooks/useMoodImages';
import { MoodBar } from './components/MoodBar/MoodBar';
import { ImageGrid } from './components/ImageGrid/ImageGrid';
import type { Mood } from './types';
import styles from './App.module.css';
→  Import everything

// ─── Per-mood CSS variable values ──────────────────────────
const MOOD_THEME: Record<Mood, {
→  Each mood has its own color theme

  accent: string;      → Main color
  glow: string;        → Glow effect
  glowWide: string;    → Wide glow
  bgTone: string;      → Background tone
}> = {
  calm:   {
    accent: '#5BA4CF',                    → Blue
    glow: 'rgba(91,164,207,0.35)',        → Blue glow
    glowWide: 'rgba(91,164,207,0.12)',
    bgTone: '#0D1B2A'                      → Dark blue background
  },

  loud:   {
    accent: '#FF3366',                    → Pink/Red
    glow: 'rgba(255,51,102,0.4)',
    glowWide: 'rgba(255,51,102,0.12)',
    bgTone: '#1A0A10'
  },

  warm:   {
    accent: '#FF9A3C',                    → Orange
    glow: 'rgba(255,154,60,0.35)',
    glowWide: 'rgba(255,154,60,0.12)',
    bgTone: '#1A0F00'
  },

  lonely: {
    accent: '#8A8FA8',                    → Purple-gray
    glow: 'rgba(138,143,168,0.25)',
    glowWide: 'rgba(138,143,168,0.08)',
    bgTone: '#0E0E14'
  },

  bright: {
    accent: '#F5E642',                    → Yellow
    glow: 'rgba(245,230,66,0.4)',
    glowWide: 'rgba(245,230,66,0.12)',
    bgTone: '#111108'
  },
};

// Default theme (before any mood is selected)
const DEFAULT_THEME = {
  accent:   '#6C757D',  → Gray
  glow:     'rgba(108,117,125,0.2)',
  glowWide: 'transparent',
  bgTone:   '#080C10',
};

function App() {
→  Main App component

  const { status, images, activeMood, error, selectMood, retry } = useMoodImages();
  →  Get all the state from the hook
  →  status: 'idle', 'loading', 'success', 'error'
  →  images: list of image objects
  →  activeMood: which mood is selected
  →  error: error message
  →  selectMood: function to select mood
  →  retry: function to retry after error

  // ── Dynamically update CSS variables on :root when mood changes ──
  useEffect(() => {
  →  Whenever activeMood changes, update colors!

    const theme = activeMood ? MOOD_THEME[activeMood] : DEFAULT_THEME;
    →  Pick theme based on mood (or default if none)

    const root = document.documentElement;
    →  Get the HTML element (document root)

    root.style.setProperty('--mood-accent',    theme.accent);
    →  Change the CSS variable in the browser
    →  This makes the colors change everywhere in the CSS!

    root.style.setProperty('--mood-glow',      theme.glow);
    root.style.setProperty('--mood-glow-wide', theme.glowWide);
    root.style.setProperty('--mood-bg-tone',   theme.bgTone);

  }, [activeMood]);
  →  Run this whenever activeMood changes

  return (
    <div className={styles.app}>

      {/* ── Background ambient glow (shifts with mood) ── */}
      <div className={styles.ambientBg} aria-hidden="true" />
      →  Big glowing circle, hidden from screen readers

      {/* ── Header ── */}
      <header className={styles.header}>
        <div className={styles.logoGroup}>
          <span className={styles.logoIcon} aria-hidden="true">🌐</span>
          <h1 className={styles.logo}>
            Vibe<span className={styles.logoAccent}>Atlas</span>
          </h1>
        </div>
        <p className={styles.tagline}>
          Find the image that matches how you feel
        </p>
      </header>

      {/* ── Mood selector ── */}
      <main id="main-content">
        <MoodBar
          activeMood={activeMood}
          onSelect={selectMood}
          isLoading={status === 'loading'}
        />
        →  Show the mood buttons

        {/* ── Divider with active mood label ── */}
        {activeMood && (
        →  If a mood is selected, show this:

          <div className={styles.moodDivider} aria-live="polite">
            <span className={styles.dividerLine} aria-hidden="true" />
            <span className={styles.moodLabel}>
              Showing <strong>{activeMood}</strong> vibes
            </span>
            <span className={styles.dividerLine} aria-hidden="true" />
          </div>
        )}

        {/* ── Image grid ── */}
        <ImageGrid
          status={status}
          images={images}
          error={error}
          onRetry={retry}
        />
        →  Show the images

      </main>

      {/* ── Footer ── */}
      <footer className={styles.footer}>
        <p>
          Photos by{' '}
          <a
            href="https://unsplash.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.unsplashCredit}
          >
            Unsplash
          </a>
          →  Link to Unsplash (required by their license)
        </p>
      </footer>
    </div>
  );
}

export default App;
```

---

## 20. `src/main.tsx` — The Entry Point

**What it is:** Where the app starts!

```typescript
import { StrictMode } from 'react';
→  Import React's strict mode (catches bugs)

import { createRoot } from 'react-dom/client';
→  Import the function to make React work

import './index.css';
→  Import global styles

import App from './App';
→  Import the main App component

const rootElement = document.getElementById('root');
→  Find the <div id="root"></div> in index.html

if (!rootElement) {
  throw new Error('[Vibe Atlas] Root element #root not found in the DOM.');
}
→  If not found, scream and stop!

createRoot(rootElement).render(
→  Put React stuff into the root element

  <StrictMode>
  →  Check for bugs and warn developers

    <App />
    →  Show the App component

  </StrictMode>
);
```

---

# 🎯 How It All Works Together (The Big Picture)

## Step-by-Step: User Clicks "Calm"

1. **User clicks the "Calm" button**
   - MoodBar hears the click
   - Calls `selectMood('calm')`

2. **selectMood runs** (in useMoodImages hook)
   - Checks if we already have "calm" images in memory
   - If NOT in memory: calls `runFetch('calm')`

3. **runFetch starts**
   - Sets status to `'loading'`
   - Shows 5 skeleton cards (the shimmer effect)
   - Calls `fetchImages('calm', signal)`

4. **fetchImages calls Unsplash** (in images.ts)
   - Sends URL: `https://api.unsplash.com/search/photos?query=calm%20peaceful%20nature%20serene&per_page=5&orientation=landscape`
   - With secret API key in the header
   - Unsplash responds with 5 images
   - We convert to our format

5. **Back in runFetch**
   - Stores images in cache
   - Sets status to `'success'`
   - Saves images in state

6. **App component re-renders**
   - useEffect sees mood changed
   - Updates CSS variables (colors change!)
   - MoodBar shows "calm" as selected
   - ImageGrid shows the 5 image cards
   - MoodDivider shows "Showing calm vibes"

7. **Images appear**
   - Each ImageCard loads the image
   - Shows placeholder while loading
   - Fades in when ready
   - Shows photographer info on hover

---

# 🧪 Special Features

## Smart Caching

- First time picking "calm": downloads 5 images
- Switch to "loud": downloads 5 different images
- Switch back to "calm": shows cached images INSTANTLY (no download!)

## Auto-Cancel

- User picks "calm", starts downloading
- Before done, user picks "loud"
- "Calm" download is CANCELLED (aborted)
- Only "loud" download continues

## Responsive Design

- 3 columns on desktop (big screen)
- 2 columns on tablet (medium screen)
- 1 column on phone (small screen)

## Accessibility

- Screen reader support
- Keyboard navigation (Tab key)
- Focus indicators
- Alt text for images
- ARIA labels

## Error Handling

- API key missing → helpful error
- Network timeout → "try again" button
- Bad connection → clear error message
- Image fails to load → fallback emoji

---

# 🎬 Summary for a 7-Year-Old

**Vibe Atlas is like a magic mood app!**

1. **You pick how you feel** (calm, loud, warm, lonely, bright)
2. **It finds pretty pictures** that match your mood (from Unsplash)
3. **The colors change** based on your mood (blue for calm, pink for loud, orange for warm, etc)
4. **You see 5 pictures** with a fancy layout
5. **Hover to see details** (who took the photo)
6. **Smart memory**: if you pick the same mood again, it remembers!

The app is built with:

- **React** = makes it interactive
- **TypeScript** = checks for mistakes
- **Vite** = makes it fast
- **CSS** = makes it pretty with smooth animations
- **Unsplash API** = gets the free pictures

It's like a game where the app reads your mind and gives you the perfect pictures! 🎨✨

---

**Created with ❤️ — Explained like you're 7! 🎉**
