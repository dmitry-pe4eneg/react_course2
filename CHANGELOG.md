# Decision log — Character Catalog (Task 2)

## 2026-12-16 — Choosing a router

- **Did:** Selected React Router for the project.
- **Options considered:** React Router or TanStack Router; compared route and search APIs, data-loading models, learning/setup cost, and fit with later state/query choices. Read `docs/router.md` → Getting Started / API Reference and the TanStack Router link in `docs/TASK.md`.
- **Decision & justification:** Chose React Router because it is simpler for beginners and easier to set up for a small project; TanStack Router's extra power would be redundant here.
- **Concepts explained:** Both can support SPA routes, nested layouts, URL parameters, and search values; their APIs and learning models differ.
- **TODO:** Decide React Router data vs declarative mode, then choose the URL schema for pagination, details, and search.

## 2026-12-16 — Choosing React Router mode

- **Did:** Selected declarative mode for React Router.
- **Options considered:** Declarative or data mode; compared app size, where loading/errors are handled, and testability. Read `docs/router.md` → Getting Started and the data-router links.
- **Decision & justification:** Chose declarative mode because this task has only a few external queries, it feels simpler as a beginner, and implementing loaders in data mode seems more complicated.
- **Concepts explained:** Declarative mode centers route rendering in components; data mode uses router loaders/actions to coordinate route data and errors.
- **TODO:** Choose the URL schema for pagination, selected details, and search.

## 2026-12-16 — Choosing the URL schema

- **Did:** Selected a hybrid URL structure: query parameters for pagination and search, and path segments for character details and About; unknown paths will show 404.
- **Options considered:** Query parameters, path segments, or a hybrid; compared shareable URLs, browser back/forward behavior, and keeping visible state aligned with the URL. Read `docs/router.md` → Basic Routing / URL values and Hooks (`useSearchParams`, `useParams`).
- **Decision & justification:** Chose the hybrid because each page and character has its own URL, while query parameters can render the same view with different state variations such as pagination or search.
- **Concepts explained:** Query parameters represent URL state; path segments identify route paths and entities.
- **TODO:** Implement the routing after sketching the route/component structure; decide testing strategy and Playwright E2E scope/organization.

## 2026-12-17 — Handling the malformed character request

- **Did:** Chose to use browser `fetch` for the character-detail request instead of `rickmortyapi`'s `getCharacter`.
- **Options considered:** Use `fetch` for this request, replace/update the API client, or inspect the dependency further; compared consistency, dependency behavior, and scope. Checked the `rickmortyapi@2.3.0` implementation and its GitHub repository.
- **Decision & justification:** Chose `fetch` because the student found an unanswered bug-fix PR from five months ago and concluded writing the request directly was the remaining option.
- **Concepts explained:** The installed client formats `41` as `/41` then inserts it after another `/`, producing `/character//41`. React `StrictMode` can run effects twice in development, causing duplicate requests separately from the 404.
- **TODO:** Student to implement the detail fetch and response/error handling; verify the URL becomes `/character/41`.

## 2026-12-17 — Clearing stale data during fetches

- **Did:** Chose to show no previous result while a request for a new URL is loading.
- **Options considered:** Keep showing the previous result or clear it until the new request completes; considered whether the visible data could be stale.
- **Decision & justification:** Chose to clear it because the student wants to avoid showing outdated results while new data is loading.
- **Concepts explained:** Loading state should align with the currently requested URL; request completion can update state asynchronously.
- **TODO:** Apply this behavior in `useFetch` while addressing the lint warning.

## 2026-12-17 — Defining an app-owned pagination type

- **Did:** Chose to define an app-owned `Pagination` interface independently of the Rick and Morty API interfaces.
- **Options considered:** Define the pagination shape locally in `PaginationBar` or reuse a shared type with `Info<T>`; considered type ownership, reuse, and coupling to the API model. Read the TypeScript Handbook → Object Types.
- **Decision & justification:** Chose an independent `Pagination` interface to keep the app's type separate from the API library's `interfaces.ts`.
- **Concepts explained:** Since API pagination metadata is nested under `info`, `Info<T>` should contain an `info` property of the pagination type rather than extend it.
- **TODO:** Decide where the app-owned interface should live and connect it to `PaginationBar`.
