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
