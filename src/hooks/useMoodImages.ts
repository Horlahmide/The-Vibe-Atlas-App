import { useReducer, useRef, useCallback } from 'react';
import type { Mood, MoodState, MoodAction, ImageResult } from '../types';
import { fetchImages } from '../api/images';

// ─── Initial State ────────────────────────────────────────────────────────────
const initialState: MoodState = {
  status:     'idle',
  images:     [],
  activeMood: null,
  error:      null,
  requestId:  0,
};

// ─── Reducer — predictable state transitions only ─────────────────────────────
function moodReducer(state: MoodState, action: MoodAction): MoodState {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, status: 'loading', activeMood: action.mood, images: [], error: null, requestId: action.requestId };

    case 'FETCH_SUCCESS':
      if (action.requestId !== state.requestId) return state;
      return { ...state, status: 'success', images: action.images, error: null };

    case 'FETCH_ERROR':
      if (action.requestId !== state.requestId) return state;
      return { ...state, status: 'error', error: action.error };

    case 'SET_CACHED':
      return { ...state, status: 'success', activeMood: action.mood, images: action.images, error: null, requestId: state.requestId + 1 };

    default:
      return state;
  }
}

// ─── Hook Return Type ─────────────────────────────────────────────────────────
export interface UseMoodImagesReturn {
  status:      MoodState['status'];
  images:      ImageResult[];
  activeMood:  Mood | null;
  error:       string | null;
  selectMood:  (mood: Mood) => void;
  retry:       () => void;
}

// ─── useMoodImages ────────────────────────────────────────────────────────────
export function useMoodImages(): UseMoodImagesReturn {
  const [state, dispatch] = useReducer(moodReducer, initialState);

  // Session-level cache: Map<Mood, ImageResult[]>
  // useRef so it persists across renders but never triggers a re-render
  const cache = useRef<Map<Mood, ImageResult[]>>(new Map());

  // Holds the AbortController for any in-flight request
  const abortRef = useRef<AbortController | null>(null);

  // Monotonically increasing ID to detect stale responses
  const requestIdRef = useRef<number>(0);

  // ─── Core fetch runner ───────────────────────────────────────────────────
  const runFetch = useCallback(async (mood: Mood) => {
    const currentRequestId = ++requestIdRef.current;

    // 1. Kill any existing in-flight request
    abortRef.current?.abort();
    abortRef.current = new AbortController();

    dispatch({ type: 'FETCH_START', mood, requestId: currentRequestId });

    try {
      const images = await fetchImages(mood, abortRef.current.signal);

      // 2. Ignore response if a newer request has been started
      if (currentRequestId !== requestIdRef.current) return;

      // 3. Store result in session cache before updating state
      cache.current.set(mood, images);
      dispatch({ type: 'FETCH_SUCCESS', images, requestId: currentRequestId });

    } catch (err) {
      // 4. Ignore if a newer request has been started
      if (currentRequestId !== requestIdRef.current) return;

      // 5. AbortError = user changed mood — silently ignore
      if (err instanceof Error && err.name === 'AbortError') return;

      // 6. Real error — show error state
      const message = err instanceof Error
        ? err.message
        : 'Something went wrong. Please try again.';
      dispatch({ type: 'FETCH_ERROR', error: message, requestId: currentRequestId });
    }
  }, []);

  // ─── selectMood: called when user clicks a mood button ───────────────────
  const selectMood = useCallback((mood: Mood) => {
    // No-op guard: same mood, not in error state → do nothing
    if (mood === state.activeMood && state.status !== 'error') return;

    // Cache hit → instant display, no network call
    const cached = cache.current.get(mood);
    if (cached) {
      abortRef.current?.abort(); // cancel any in-flight request
      dispatch({ type: 'SET_CACHED', mood, images: cached });
      return;
    }

    // Cache miss → fetch from Unsplash
    runFetch(mood);
  }, [state.activeMood, state.status, runFetch]);

  // ─── retry: clears cache entry and re-fetches ─────────────────────────
  const retry = useCallback(() => {
    if (!state.activeMood) return;
    // Remove the bad cache entry (there shouldn't be one on error, but be safe)
    cache.current.delete(state.activeMood);
    runFetch(state.activeMood);
  }, [state.activeMood, runFetch]);

  return {
    status:     state.status,
    images:     state.images,
    activeMood: state.activeMood,
    error:      state.error,
    selectMood,
    retry,
  };
}
