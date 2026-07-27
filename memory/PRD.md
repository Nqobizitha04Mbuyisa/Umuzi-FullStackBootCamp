# Coffee Brew Log — PRD

## Original problem statement

Build a production-quality Full Stack Coffee Brew Log application with:

- Frontend: React 19 + Vite + Tailwind CSS + React Router + Axios + React Hook Form + React Hot Toast + Lucide Icons
- Backend: Java 17 + Spring Boot 3 + Spring Web + Spring Data JPA + Validation + Lombok
- Database: PostgreSQL (Neon compatible)
- Deployment: Render (frontend static, backend web service) + Neon

Full CRUD for brew records, filter by brew method, edit/delete, coffee-inspired
UI, deployment-ready, documented.

## User personas

- **Home barista** — logs recipes to reproduce the best cups.
- **Specialty coffee shop owner** — tracks new beans and dial-in sessions.
- **Bootcamp reviewer** — evaluates code quality, architecture and docs.

## Core requirements (locked)

- Layered Spring Boot backend (controller / service / repository / entity /
  dto / mapper / config / exception).
- REST endpoints for full CRUD with proper status codes (200, 201, 204, 400,
  404, 500).
- Bean Validation on DTOs mirrored in the frontend form.
- Global exception handler returning uniform JSON error payloads.
- CORS configurable via env var.
- No secrets committed — everything via env vars, plus `.env.example`.
- Postgres schema managed by Hibernate `ddl-auto`.
- Modern coffee-themed UI using the exact palette provided by the user:
  espresso `#4E342E`, coffee `#6F4E37`, latte `#D7CCC8`, cream `#F8F5F2`,
  caramel `#C89B3C`, success `#2E7D32`, danger `#C62828`.
- Fonts: Inter (body) + Poppins (display).
- `document.title` dynamically shows `Brews: {n}`.

## Implemented (2026-07-23)

### Backend (`/app/backend`)

- Maven project, Spring Boot 3.3.5, Java 17.
- Entity `Brew` with fields: id, coffeeName, brewMethod, coffeeGrams,
  waterMl, brewTime, grindSize, rating, notes, createdAt, updatedAt.
- Timestamps auto-managed via `@PrePersist` / `@PreUpdate`.
- Repository with derived queries for filter + sort.
- Service layer with transactional boundaries.
- REST controller exposing `GET/POST/PUT/DELETE /api/brews[/{id}]` with
  optional `brewMethod` and `sort` (`newest` / `oldest`) query params.
- DTOs (`BrewRequestDto`, `BrewResponseDto`, `ApiErrorResponse`) and mapper.
- `GlobalExceptionHandler` handling validation, not-found, malformed JSON,
  type mismatch and unexpected errors.
- `CorsConfig` driven by `CORS_ALLOWED_ORIGINS`.
- `application.properties` fully env-driven.
- `.env.example` shipped.
- **Verified end-to-end** with real PostgreSQL: all CRUD endpoints returned
  correct payloads and status codes (201 create, 200 list/get/put, 204
  delete, 400 validation with fieldErrors, 404 not-found).

### Frontend (`/app/frontend`)

- Vite + React 19 + Tailwind CSS.
- Components: Navbar, Header, BrewCard, BrewList, FilterDropdown,
  SortDropdown, SearchBar, BrewForm (shared create/edit), EditBrewModal,
  DeleteConfirmDialog, EmptyState, LoadingSpinner, LoadingSkeleton,
  StarRating, Footer.
- Pages: HomePage, NewBrewPage, NotFoundPage, ErrorPage.
- Hooks: `useBrews` (fetch + local mutation helpers), `useDocumentTitle`.
- Axios API layer (`src/api/brewApi.js`) normalising server errors.
- React Hook Form validation mirroring backend rules.
- React Hot Toast for success/error notifications.
- Client-side search over `coffeeName`.
- Character counter on notes (max 1000).
- Skeleton loading, empty state, 404 page, error page.
- Fully responsive (mobile / tablet / desktop) with Tailwind grid.
- Rendering, form submit, edit modal, delete confirm and filter all
  verified in the browser via Playwright screenshots.

### Documentation

- `/app/README.md` — overview, quick start, API summary, env vars.
- `/app/Documentation.md` — architecture, data model, full REST reference,
  validation rules, component map, testing tips.
- `/app/deployment.md` — Neon + Render step-by-step deployment guide.

## What's NOT included

- No authentication (out of scope for the assessment).
- No user accounts / multi-tenant support.
- No image upload for beans.
- No pagination — the list is expected to be small; add pagination if the
  dataset grows.
- No Flyway/Liquibase migrations — Hibernate `ddl-auto=update` is used for
  simplicity. Add migrations before real production data.
- No CI/CD workflow file — optional add-on.

## Backlog (P1 → P2)

- P1 — Pagination + infinite scroll on the brew list.
- P1 — Flyway migrations to replace `ddl-auto=update`.
- P1 — Backend unit + integration tests (`@DataJpaTest`, `@WebMvcTest`).
- P2 — Export brews as CSV / share individual brew via link.
- P2 — User accounts + per-user brew journals.
- P2 — Bean inventory and freshness tracking.
- P2 — Progressive Web App (installable + offline).
- P2 — Dark mode.

## Environment / operations

- Backend env: `DATABASE_URL`, `DATABASE_USERNAME`, `DATABASE_PASSWORD`,
  `PORT`, `JPA_DDL_AUTO`, `JPA_SHOW_SQL`, `CORS_ALLOWED_ORIGINS`.
- Frontend env: `VITE_API_BASE_URL`.
- Deploy targets: Render (frontend static + backend web service) + Neon.

## Change log

- 2026-07-23 — Initial delivery: full backend, full frontend, all three
  docs, verified locally against a real PostgreSQL database.
