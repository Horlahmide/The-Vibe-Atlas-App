# 🕵️‍♂️ Vibe Atlas — Lie Detector Game

This document preserves the 5 statements about the Vibe Atlas App codebase, identifying which statement was the lie and explaining the exact code implementation that resolved the mystery.

---

## 📋 The 5 Statements

1. **Statement 1 (True)**: In [useMoodImages.ts], the application implements a session-level cache using a React `useRef` holding a `Map`. When the user clicks the "Try Again" (retry) button after a failed request, the hook deletes the entry for the active mood from this cache and re-runs the fetch.
2. **Statement 2 (True)**: In [images.ts], the function `fetchImages` implements a custom timeout wrapper (`withTimeout`) that rejects the request and throws an error saying `"Request timed out. Please try again."` if the Unsplash API request takes longer than 8 seconds (8000ms).
3. **Statement 3 (LIE ❌)**: In [images.ts], when mapping the raw Unsplash API response to the `ImageResult` type, the code falls back to using `photo.urls?.small` if `photo.urls?.regular` is missing, and if the photographer's name is not present in the response, it defaults to the string `'Anonymous'`.
4. **Statement 4 (True)**: In [ImageCard.tsx], the hover overlay containing the photographer's name and profile link is marked with `aria-hidden="true"`, which means these links are hidden from assistive technologies like screen readers.
5. **Statement 5 (True)**: In [MoodBar.tsx], the individual buttons for each mood (Calm, Loud, Warm, Lonely, Bright) are disabled while images are loading to prevent users from spamming the Unsplash API with requests.

---

## 🔍 How We Spotted the Lie

### What Statement 3 Claimed

> "...if the photographer's name is not present in the response, it defaults to the string `'Anonymous'`."

### What the Code Actually Says

In [images.ts], inside the response mapping function `mapToImageResult`, the codebase maps the photographer name like so:

```typescript
function mapToImageResult(photo: any): ImageResult {
  return {
    id: photo.id,
    url: photo.urls?.regular ?? photo.urls?.small, // <-- This part is True!
    fullUrl: photo.links?.html,
    photographerName: photo.user?.name ?? "Unknown", // <-- This part is the Lie! It defaults to 'Unknown', not 'Anonymous'
    photographerUrl: photo.user?.links?.html ?? "https://unsplash.com",
    description: photo.alt_description ?? photo.description ?? "A mood image",
    blurHash: photo.blur_hash,
  };
}
```

### Key Takeaways

- The first part of Statement 3 was **true**—the code does fallback to `photo.urls?.small` if `photo.urls?.regular` is missing.
- The second part was the **lie**—if `photo.user?.name` is missing or null, the nullish coalescing operator (`??`) evaluates to `'Unknown'`, not `'Anonymous'`.
