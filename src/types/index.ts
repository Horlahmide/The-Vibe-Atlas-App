// ─── Mood ────────────────────────────────────────────────────────────────────
export type Mood = 'calm' | 'loud' | 'warm' | 'lonely' | 'bright';

export const MOODS: Mood[] = ['calm', 'loud', 'warm', 'lonely', 'bright'];

// Search keywords sent to Unsplash per mood
export const MOOD_KEYWORDS: Record<Mood, string> = {
  calm:   'calm peaceful nature serene',
  loud:   'electric neon city loud music',
  warm:   'warm golden sunset cozy fire',
  lonely: 'lonely empty quiet solitude fog',
  bright: 'bright colorful sunshine vibrant joy',
};

// ─── Image Result ─────────────────────────────────────────────────────────────
export interface ImageResult {
  id: string;
  url: string;              // display URL (regular size)
  fullUrl: string;          // link to photo on Unsplash (required by their ToS)
  photographerName: string; // credit (required by Unsplash ToS)
  photographerUrl: string;  // link to photographer profile
  description: string;      // alt text for accessibility
  blurHash?: string;        // optional blur placeholder
}

// ─── Fetch Status ─────────────────────────────────────────────────────────────
export type FetchStatus = 'idle' | 'loading' | 'success' | 'error';

// ─── Hook State ───────────────────────────────────────────────────────────────
export interface MoodState {
  status: FetchStatus;
  images: ImageResult[];
  activeMood: Mood | null;
  error: string | null;
  requestId: number;
}

// ─── Reducer Actions ──────────────────────────────────────────────────────────
export type MoodAction =
  | { type: 'FETCH_START'; mood: Mood; requestId: number }
  | { type: 'FETCH_SUCCESS'; images: ImageResult[]; requestId: number }
  | { type: 'FETCH_ERROR'; error: string; requestId: number }
  | { type: 'SET_CACHED'; mood: Mood; images: ImageResult[] };
