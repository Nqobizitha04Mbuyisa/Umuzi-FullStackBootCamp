# Documentation

Detailed reference for the Coffee Brew Log project — architecture, data model,
REST API, validation rules and the frontend component map.

## 1. Architecture

```
┌──────────────────────┐        ┌──────────────────────────┐        ┌────────────────┐
│  React 19 (Vite)     │ HTTPS  │  Spring Boot 3 (Java 17) │ JDBC   │  PostgreSQL    │
│  Tailwind, RRD, RHF  │◀──────▶│  REST /api/brews         │◀──────▶│  (Neon)        │
│  react-hot-toast     │        │  Layered architecture    │        │  brews table   │
└──────────────────────┘        └──────────────────────────┘        └────────────────┘
```

Backend follows a strict layered architecture:

```
controller → service → repository → entity
                 │
                 └──► mapper (DTO ↔ Entity)
                 └──► exception (custom + global handler)
                 └──► config (CORS)
                 └──► dto (request / response / error)
```

DTOs are the only types crossing the HTTP boundary — entities are never
serialized directly.

## 2. Data model

### `Brew` entity → `brews` table

| Field         | JSON key       | Type       | Constraints                                     |
|---------------|----------------|------------|-------------------------------------------------|
| id            | `id`           | `Long`     | PK, auto-generated                              |
| coffeeName    | `coffeeName`   | `String`   | not blank, ≤ 120 chars                          |
| brewMethod    | `brewMethod`   | `String`   | not blank, ≤ 60 chars                           |
| coffeeGrams   | `coffeeGrams`  | `Double`   | not null, positive (`> 0`)                      |
| waterMl       | `waterMl`      | `Double`   | not null, positive (`> 0`)                      |
| brewTime      | `brewTime`     | `Integer`  | not null, positive (`> 0`), seconds             |
| grindSize     | `grindSize`    | `String`   | not blank, ≤ 40 chars                           |
| rating        | `rating`       | `Integer`  | not null, `1 ≤ rating ≤ 5`                      |
| notes         | `notes`        | `String?`  | optional, ≤ 1000 chars                          |
| createdAt     | `createdAt`    | `Instant`  | set on insert (UTC), never updated              |
| updatedAt     | `updatedAt`    | `Instant`  | set on insert, refreshed on every update (UTC)  |

Hibernate manages the schema via `spring.jpa.hibernate.ddl-auto`. Use
`update` while iterating and switch to `validate` (paired with a real
migration tool such as Flyway) for production once the schema is stable.

## 3. REST API

Base URL: `${API}/api/brews` where `${API}` is the deployed backend origin.

All requests and responses use `application/json`. Timestamps are ISO-8601
UTC (`2026-07-23T18:00:00Z`).

### 3.1 List brews

```
GET /api/brews?brewMethod=V60&sort=newest
```

Query parameters:

- `brewMethod` — optional. One of `V60`, `French Press`, `Aeropress`,
  `Espresso`, `Chemex`, `All`. Case-insensitive. Omit or set to `All` for
  no filter.
- `sort` — optional. `newest` (default) or `oldest`.

Response `200 OK`:

```json
[
  {
    "id": 1,
    "coffeeName": "Ethiopia Yirgacheffe",
    "brewMethod": "V60",
    "coffeeGrams": 18.0,
    "waterMl": 300.0,
    "brewTime": 210,
    "grindSize": "Medium-Fine",
    "rating": 5,
    "notes": "Bright, floral",
    "createdAt": "2026-07-23T18:00:00Z",
    "updatedAt": "2026-07-23T18:00:00Z"
  }
]
```

### 3.2 Get one brew

```
GET /api/brews/{id}
```

Response `200 OK` — same shape as one entry above.
Response `404 Not Found` if the id does not exist.

### 3.3 Create brew

```
POST /api/brews
Content-Type: application/json
```

Body: fields as described in §2 (except `id`, `createdAt`, `updatedAt`).

Response `201 Created`:

- `Location: /api/brews/{id}`
- Body: the created brew.

Response `400 Bad Request` on validation failure:

```json
{
  "timestamp": "2026-07-23T18:00:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "path": "/api/brews",
  "fieldErrors": {
    "coffeeName": "coffeeName is required",
    "rating": "rating must be between 1 and 5"
  }
}
```

### 3.4 Update brew

```
PUT /api/brews/{id}
```

Body: same as create.

Response `200 OK` with the updated brew, or `404` / `400`.

### 3.5 Delete brew

```
DELETE /api/brews/{id}
```

Response `204 No Content`, or `404` if the id does not exist.

### 3.6 Error contract

Every non-2xx response uses the same shape:

```json
{
  "timestamp": "…",
  "status": 400,
  "error": "Bad Request",
  "message": "…",
  "path": "/api/brews",
  "fieldErrors": { "fieldName": "why" }   // present for validation errors
}
```

Handled by `GlobalExceptionHandler` — covers validation, unreadable JSON,
type mismatch, not-found and unexpected errors (`500`).

## 4. Validation

Backend uses `jakarta.validation` annotations (`@NotBlank`, `@NotNull`,
`@Positive`, `@Min`, `@Max`, `@Size`). Frontend mirrors the same rules in
`BrewForm` via `react-hook-form`, so users get instant feedback and the
server acts as the enforcement layer.

## 5. Frontend

### 5.1 Component map

| Component              | Responsibility                                    |
|------------------------|---------------------------------------------------|
| `Navbar`               | Sticky top nav with routes                        |
| `Header`               | Page title + subtitle + right-aligned actions     |
| `SearchBar`            | Client-side search over `coffeeName`              |
| `FilterDropdown`       | Filter by brew method                             |
| `SortDropdown`         | Sort newest / oldest                              |
| `BrewList`             | Grid, loading state, error state, empty state     |
| `BrewCard`             | Single brew card with edit / delete               |
| `StarRating`           | Visual 1–5 star display                           |
| `BrewForm`             | Shared create/edit form (RHF + validation)        |
| `EditBrewModal`        | Modal wrapper around `BrewForm`                   |
| `DeleteConfirmDialog`  | Confirmation before destructive action            |
| `EmptyState`           | Friendly zero-state with CTA                      |
| `LoadingSkeleton`      | Card-shaped shimmer                               |
| `LoadingSpinner`       | Inline spinner                                    |
| `Footer`               | Site footer                                       |

### 5.2 Data flow

`useBrews({ brewMethod, sort })` is the single hook that fetches the list
and exposes `addBrew`, `replaceBrew`, `removeBrew` helpers so cards can be
mutated in place without full refetches. `HomePage` orchestrates modal /
dialog state and drives all writes through `brewApi`.

### 5.3 API layer

`src/api/brewApi.js` centralises Axios calls, sets `Content-Type`, applies
a 15 s timeout, and normalises server errors into
`{ message, fieldErrors, status }`. This is what forms consume when
displaying per-field messages returned by the backend.

### 5.4 Dynamic document title

`useDocumentTitle('Brews: N')` runs on the home page and updates
`document.title` whenever the total brew count changes.

## 6. Styling & theme

Tailwind is configured (`tailwind.config.js`) with the brand palette:

- Espresso `#4E342E`
- Coffee `#6F4E37`
- Latte `#D7CCC8`
- Cream `#F8F5F2`
- Caramel `#C89B3C`
- Success `#2E7D32`
- Danger `#C62828`

Typography is Inter for body, Poppins for headings (loaded from Google
Fonts in `index.html`). Corners are rounded 12–18px, shadows are soft
(`shadow-card`), animations are subtle (`animate-fade-up`, shimmer for
skeletons).

## 7. Testing tips

Curl end-to-end examples (replace `$API`):

```bash
curl -X POST $API/api/brews -H 'Content-Type: application/json' -d '{
  "coffeeName":"Colombia La Palma",
  "brewMethod":"Aeropress",
  "coffeeGrams":15, "waterMl":225, "brewTime":90,
  "grindSize":"Medium", "rating":4,
  "notes":"Sweet, milk-chocolate"
}'
```
