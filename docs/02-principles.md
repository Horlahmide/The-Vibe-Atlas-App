# 🏗️ Vibe Atlas — Core Engineering Principles

This document outlines the architectural patterns that make Vibe Atlas maintainable and scalable.

---

## 1. 🎯 Separation of Concerns (SoC)
**Rule:** Each layer has exactly one responsibility.

| Layer | Responsibility | Primary File |
| :--- | :--- | :--- |
| **API** | Fetching & data normalization | `src/api/images.ts` |
| **State** | Logic, caching, and state transitions | `src/hooks/useMoodImages.ts` |
| **UI** | Displaying data & capturing user input | `src/components/*` |
| **App** | Orchestrating layers & theming | `src/App.tsx` |

**Why?** You can swap the API or change the UI without breaking the business logic.

---

## 2. 📊 State Machine Management
**Rule:** Use a reducer to define explicit, valid states.

The app uses a **FetchStatus** machine: `idle` → `loading` → `success` OR `error`.

```typescript
// Predictable transitions only
case 'FETCH_START': return { ...state, status: 'loading', images: [], error: null };
case 'FETCH_SUCCESS': return { ...state, status: 'success', images: action.images };
```

**Why?** Prevents "impossible states" (like showing a loader and an error at the same time).

---

## 3. ⚠️ Multi-Level Error Handling
**Rule:** Catch errors early and flow them to the UI gracefully.

1.  **API Level:** Checks for missing keys, 403 rate limits, and network timeouts.
2.  **State Level:** Catches API errors, ignores `AbortError` (mood switches), and updates state.
3.  **UI Level:** Displays a user-friendly `ErrorState` component with a `retry` option.

**Why?** The app stays alive even when the network or API fails.

---

## 4. 💉 Dependency Injection
**Rule:** Pass functions and data as props rather than hardcoding them.

Components like `MoodBar` or `ImageGrid` don't fetch data; they receive `onSelect` or `images` as dependencies from the parent.

**Why?** Makes components 100% testable and reusable in different parts of the app.

---

## 5. ♻️ Immutability
**Rule:** Never modify data directly; always create a new copy.

*   **Mapping:** API data is transformed into new objects.
*   **State:** The reducer uses `...spread` to return new state objects.
*   **Props:** All data passed to components is treated as read-only.

**Why?** Prevents accidental side effects and enables React's efficient re-rendering.

---

## 🧩 Principle Summary

| Principle | Implementation | Main Benefit |
| :--- | :--- | :--- |
| **SoC** | API / State / UI Layers | Maintainability |
| **State Machine** | `useReducer` + `FetchStatus` | Predictability |
| **Error Handling** | Try-catch + Error UI | Resilience |
| **Injection** | Props & Callbacks | Testability |
| **Immutability** | `...spread` & `.map()` | Performance |
