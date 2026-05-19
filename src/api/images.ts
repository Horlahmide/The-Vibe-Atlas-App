import type { Mood, ImageResult } from '../types';
import { MOOD_KEYWORDS } from '../types';

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY as string;
const BASE_URL = 'https://api.unsplash.com';
const RESULTS_PER_MOOD = 5;
const TIMEOUT_MS = 8000;

// ─── Guard: catch missing API key early ──────────────────────────────────────
function assertApiKey(): void {
  if (!ACCESS_KEY) {
    throw new Error(
      '[Vibe Atlas] Missing VITE_UNSPLASH_ACCESS_KEY in your .env file.\n' +
      'Get a free key at https://unsplash.com/developers'
    );
  }
}

// ─── Shape the raw Unsplash response into our ImageResult type ───────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapToImageResult(photo: any): ImageResult {
  return {
    id:               photo.id,
    url:              photo.urls?.regular ?? photo.urls?.small,
    fullUrl:          photo.links?.html,
    photographerName: photo.user?.name ?? 'Unknown',
    photographerUrl:  photo.user?.links?.html ?? 'https://unsplash.com',
    description:      photo.alt_description ?? photo.description ?? 'A mood image',
    blurHash:         photo.blur_hash,
  };
}

// ─── Timeout wrapper ─────────────────────────────────────────────────────────
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  const timeout = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error('Request timed out. Please try again.')), ms)
  );
  return Promise.race([promise, timeout]);
}

// ─── Main fetch function ──────────────────────────────────────────────────────
// Pure function — no React, no state. Just: mood + signal → ImageResult[]
export async function fetchImages(
  mood: Mood,
  signal: AbortSignal
): Promise<ImageResult[]> {
  assertApiKey();

  const query = encodeURIComponent(MOOD_KEYWORDS[mood]);
  const url = `${BASE_URL}/search/photos?query=${query}&per_page=${RESULTS_PER_MOOD}&orientation=landscape`;

  const fetchPromise = fetch(url, {
    signal,
    headers: {
      Authorization: `Client-ID ${ACCESS_KEY}`,
      'Accept-Version': 'v1',
    },
  }).then(async (res) => {
    if (!res.ok) {
      // Provide specific messages for common HTTP errors
      if (res.status === 401) throw new Error('Invalid Unsplash API key. Check your .env file.');
      if (res.status === 403) throw new Error('Rate limit reached. Please wait a moment.');
      throw new Error(`Unsplash returned ${res.status}. Please try again.`);
    }
    const data = await res.json();

    if (!data.results || data.results.length === 0) {
      throw new Error('No images found for this mood. Try again.');
    }

    return data.results.map(mapToImageResult) as ImageResult[];
  });

  return withTimeout(fetchPromise, TIMEOUT_MS);
}
