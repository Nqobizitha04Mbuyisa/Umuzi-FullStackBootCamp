# Coffee Brew Log ☕

A production-quality full-stack coffee brewing journal. Log every pour-over,
espresso and press pot recipe, dial in ratios, rate the cup and search or
filter past brews to build a repeatable coffee ritual.

- **Frontend** — React 19 + Vite + Tailwind CSS + React Router + Axios +
  React Hook Form + React Hot Toast + Lucide Icons
- **Backend** — Java 17 + Spring Boot 3 + Spring Web + Spring Data JPA +
  Bean Validation + Lombok
- **Database** — PostgreSQL (Neon compatible)
- **Deployment** — Render (frontend static site + backend web service) + Neon

## Features

- Full CRUD for brew entries (create, read, update, delete)
- Filter by brew method (V60, French Press, Aeropress, Espresso, Chemex)
- Sort by newest / oldest
- Live search by coffee name
- 1–5 star rating with visual display
- Notes field with live character counter (max 1000)
- Responsive design (mobile, tablet, desktop)
- Loading skeletons, empty state, error page, 404 page
- Toast notifications for every user action
- Global exception handling with structured JSON errors
- CORS enabled and configurable per environment
- Dynamic page title showing total brew count
- Zero secrets in source — everything driven by env vars

## Project structure

```
.
├── backend/                     # Spring Boot API
│   ├── src/main/java/com/coffeebrew/
│   │   ├── controller/          # REST controllers
│   │   ├── service/             # Business logic
│   │   ├── repository/          # Spring Data JPA repositories
│   │   ├── entity/              # JPA entities
│   │   ├── dto/                 # Request / response DTOs
│   │   ├── mapper/              # Entity <-> DTO mapping
│   │   ├── config/              # CORS + Spring config
│   │   └── exception/           # Custom exceptions + global handler
│   ├── src/main/resources/application.properties
│   ├── .env.example
│   └── pom.xml
└── frontend/                    # Vite + React 19
    ├── src/
    │   ├── api/                 # Axios service layer
    │   ├── components/          # Reusable UI components
    │   ├── hooks/               # Custom hooks (useBrews, useDocumentTitle)
    │   ├── pages/               # Route-level pages
    │   ├── utils/               # Formatting helpers
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env.example
    ├── package.json
    └── vite.config.js
```

## Quick start

### 1. Provision a PostgreSQL database

Any Postgres 13+ will work. For zero-config production use, create a free
project on [Neon](https://neon.tech/) and copy the connection details.

### 2. Backend

```bash
cd backend
cp .env.example .env         # then edit DATABASE_URL / DATABASE_USERNAME / DATABASE_PASSWORD
export $(grep -v '^#' .env | xargs)   # or use direnv / dotenv-cli
./mvnw -DskipTests package   # or: mvn -DskipTests package
java -jar target/coffee-brew-log.jar
```

The API is available at [http://localhost:8080/api/brews](http://localhost:8080/api/brews).

### 3. Frontend

```bash
cd frontend
cp .env.example .env         # then set VITE_API_BASE_URL to your backend URL
yarn install                 # or: npm install
yarn dev                     # or: npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## REST API

| Method | Path              | Description                        | Success |
|--------|-------------------|------------------------------------|---------|
| GET    | `/api/brews`      | List brews (filter, sort)          | 200     |
| GET    | `/api/brews/{id}` | Fetch a single brew                | 200     |
| POST   | `/api/brews`      | Create a brew                      | 201     |
| PUT    | `/api/brews/{id}` | Replace fields of an existing brew | 200     |
| DELETE | `/api/brews/{id}` | Delete a brew                      | 204     |

Query parameters for `GET /api/brews`:

- `brewMethod` — optional, filters by exact method (case-insensitive). Use
  `All` or omit to return every brew.
- `sort` — `newest` (default) or `oldest`.

See [`Documentation.md`](./Documentation.md) for full request / response
schemas and validation rules.

## Environment variables

### Backend (`backend/.env`)

| Variable                | Required | Description                                                  |
|-------------------------|----------|--------------------------------------------------------------|
| `DATABASE_URL`          | Yes      | JDBC URL, e.g. `jdbc:postgresql://host:5432/db?sslmode=require` |
| `DATABASE_USERNAME`     | Yes      | Postgres user                                                |
| `DATABASE_PASSWORD`     | Yes      | Postgres password                                            |
| `PORT`                  | No       | HTTP port (default `8080`, Render injects one automatically) |
| `JPA_DDL_AUTO`          | No       | `update` (dev) or `validate` (prod)                          |
| `JPA_SHOW_SQL`          | No       | `true` / `false`                                             |
| `CORS_ALLOWED_ORIGINS`  | No       | Comma-separated origin patterns                              |

### Frontend (`frontend/.env`)

| Variable                | Required | Description                                    |
|-------------------------|----------|------------------------------------------------|
| `VITE_API_BASE_URL`     | Yes      | Public base URL of the backend (no trailing /) |

## Docker

The app is fully containerized. To run the full stack (Postgres + backend +
frontend) locally with a single command:

```bash
docker compose up --build
```

- Frontend: <http://localhost:5173>
- Backend:  <http://localhost:8080/api/brews>
- Postgres: `localhost:5432` (`brewuser` / `brewpass`)

Individual images:

```bash
# Backend
docker build -t coffee-brew-backend ./backend
docker run -p 8080:8080 --env-file backend/.env coffee-brew-backend

# Frontend (VITE_API_BASE_URL must be passed as a build-arg)
docker build --build-arg VITE_API_BASE_URL=http://localhost:8080 \
  -t coffee-brew-frontend ./frontend
docker run -p 5173:8080 coffee-brew-frontend
```

## Deployment

Deploy each service as a Docker container on Render (recommended) or as a
native Java service + Static Site. Full step-by-step in
[`deployment.md`](./deployment.md).

## Scripts cheatsheet

Backend:

```bash
mvn -DskipTests package        # build fat jar
mvn spring-boot:run            # dev run
mvn test                       # unit tests
```

Frontend:

```bash
yarn dev        # start dev server on :5173
yarn build      # production build into dist/
yarn preview    # preview production build
```

## License

MIT © 2026
