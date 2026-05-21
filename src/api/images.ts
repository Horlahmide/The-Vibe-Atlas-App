import type { Mood, ImageResult } from '../types';
import { MOOD_KEYWORDS } from '../types';

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY as string;
const BASE_URL = 'https://api.unsplash.com';
const RESULTS_PER_MOOD = 6;
const TIMEOUT_MS = 8000;
const MAX_RETRIES = 3;
const INITIAL_RETRY_DELAY = 1000;

// ─── Guard: catch missing API key early ──────────────────────────────────────
function assertApiKey(): void {
  if (!ACCESS_KEY) {
    throw new Error(
      '[Vibe Atlas] Missing VITE_UNSPLASH_ACCESS_KEY in your .env file.\n' +
      'Get a free key at https://unsplash.com/developers'
    );
  }
}

// ─── Validate API key format (without exposing the key in logs) ──────────────
function validateApiKey(): void {
  assertApiKey();

  if (typeof ACCESS_KEY !== 'string') {
    throw new Error('[Vibe Atlas] API key must be a string.');
  }

  if (ACCESS_KEY.length < 40 || ACCESS_KEY.length > 50) {
    console.warn(
      `[Vibe Atlas] API key length is unusual (${ACCESS_KEY.length} chars). Expected ~43 chars.`
    );
  }
}

validateApiKey();

// ─── Exponential backoff with jitter ─────────────────────────────────────────
function getBackoffDelay(attempt: number): number {
  const exponential = INITIAL_RETRY_DELAY * Math.pow(2, attempt);
  const jitter = Math.random() * 1000;
  return exponential + jitter;
}

// ─── Parse rate-limit headers from Unsplash response ─────────────────────────
function parseRateLimitHeaders(res: Response): { remaining: number; reset: number } {
  const remaining = parseInt(res.headers.get('X-Ratelimit-Remaining') ?? '-1', 10);
  const reset = parseInt(res.headers.get('X-Ratelimit-Reset') ?? '0', 10);
  return { remaining, reset };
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
  signal: AbortSignal,
  attempt: number = 0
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
    const { remaining, reset } = parseRateLimitHeaders(res);

    if (remaining >= 0 && remaining < 10) {
      console.warn(`[Vibe Atlas] API calls remaining: ${remaining}`);
    }

    if (!res.ok) {
      console.warn(`[Vibe Atlas] API returned ${res.status}`);

      if (res.status === 401) throw new Error('Invalid Unsplash API key. Check your .env file.');

      if (res.status === 403) {
        const resetTime = new Date(reset * 1000);
        const waitSeconds = Math.ceil((resetTime.getTime() - Date.now()) / 1000);
        const error = new Error(`Rate limit reached. Please wait ${waitSeconds} seconds.`);
        (error as any).isRateLimited = true;
        (error as any).retryAfter = waitSeconds;
        throw error;
      }

      throw new Error(`Unsplash returned ${res.status}. Please try again.`);
    }
    const data = await res.json();

    if (!data.results || data.results.length === 0) {
      throw new Error('No images found for this mood. Try again.');
    }

    return data.results.map(mapToImageResult) as ImageResult[];
  }).catch((err) => {
    console.error(
      '[Vibe Atlas] Fetch failed:',
      err instanceof Error ? err.message : err
    );
    throw err;
  });

  try {
    return await withTimeout(fetchPromise, TIMEOUT_MS);
  } catch (err) {
    const isRetryable =
      (err as any)?.isRateLimited ||
      (err instanceof Error && err.message.includes('timed out'));

    if (isRetryable && attempt < MAX_RETRIES) {
      const delay = getBackoffDelay(attempt);
      console.warn(
        `[Vibe Atlas] Retrying in ${Math.round(delay)}ms... (attempt ${attempt + 1}/${MAX_RETRIES})`
      );
      await new Promise((resolve) => setTimeout(resolve, delay));
      return fetchImages(mood, signal, attempt + 1);
    }

    throw err;
  }
}
