# Assignment 6 — Post Dashboard

A React + Vite dashboard that loads posts asynchronously with `fetch`, manages async state via `useReducer`, handles loading/error/empty states, and filters posts as derived state during render.

## File Organization
- `index.html`: HTML shell mounting `#root`.
- `src/main.jsx`: Entry point rendering `App`.
- `src/api/postsApi.js`: Pure Fetch API layer requesting posts from JSONPlaceholder.
- `src/reducer/postsReducer.js`: Pure reducer handling `FETCH_START`, `FETCH_SUCCESS`, and `FETCH_ERROR`.
- `src/components/FilterForm.jsx`: Controlled input form for title filtering.
- `src/components/PostList.jsx`: Renders post items with `.map()` and stable `id` keys.
- `src/components/Post.jsx`: Stateless presentational card for a single post.
- `src/App.jsx`: Owns reducer state, triggers `useEffect` fetch with cleanup, and derives `filteredPosts` during render.

## Challenges Faced
- Avoiding stale updates or StrictMode double-mount noise by pairing `AbortController` with an `isActive` guard in `useEffect`.
- Keeping filtering purely derived during render instead of duplicating filtered arrays in state or syncing them with an effect.