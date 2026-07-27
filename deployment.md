# Deployment guide

The app is fully containerized. You can deploy it two ways:

- **Docker on Render** (recommended — same image runs locally and in prod)
- **Native Java + Static Site on Render** (no Docker required)

Database is **Neon PostgreSQL** in both cases.

---

## Option 1 — Docker on Render (recommended)

Every service ships with its own multi-stage `Dockerfile`. Nothing extra to
install — Render builds the image straight from your repo.

### 1. Database — Neon PostgreSQL

1. Sign up at [neon.tech](https://neon.tech/) and create a project.
2. Copy the connection details and build a JDBC URL:
   ```
   jdbc:postgresql://<host>/<db>?sslmode=require&channelBinding=require
   ```
   Neon **requires** `sslmode=require`.

### 2. Backend — Render Web Service (Docker)

1. Push the repo to GitHub.
2. Render → **New +** → **Web Service** → connect the repo.
3. Configure:
   - **Environment:** `Docker`
   - **Root Directory:** `backend`
   - **Dockerfile Path:** `backend/Dockerfile` (auto-detected)
   - **Instance:** Free is fine to start.
4. Environment variables:

   | Key                     | Value                                                |
   |-------------------------|------------------------------------------------------|
   | `DATABASE_URL`          | `jdbc:postgresql://<neon-host>/<db>?sslmode=require` |
   | `DATABASE_USERNAME`     | Neon user                                            |
   | `DATABASE_PASSWORD`     | Neon password                                        |
   | `JPA_DDL_AUTO`          | `update` (first deploy) → `validate` later           |
   | `CORS_ALLOWED_ORIGINS`  | `https://<your-frontend>.onrender.com`               |

   > Do **not** set `PORT` manually — Render injects it and the Dockerfile
   > wires it into `-Dserver.port=${PORT}`.

5. Deploy. When you see `Started CoffeeBrewApplication`, hit
   `https://<your-backend>.onrender.com/api/brews` → `[]`.

### 3. Frontend — Render Web Service (Docker)

The frontend is served by nginx inside the container with SPA rewrites
already configured (`nginx.conf`), so React Router works out of the box.

1. Render → **New +** → **Web Service** → same repo.
2. Configure:
   - **Environment:** `Docker`
   - **Root Directory:** `frontend`
   - **Dockerfile Path:** `frontend/Dockerfile`
3. **Build-time** environment variable (Vite inlines this into the bundle,
   so it must be set at build time — Render calls this a *Build Argument*
   under *Advanced → Environment*):

   | Key                   | Value                                          |
   |-----------------------|------------------------------------------------|
   | `VITE_API_BASE_URL`   | `https://<your-backend>.onrender.com`          |

4. Deploy. Visit `https://<your-frontend>.onrender.com` — the empty state
   should render, `document.title` should read `Brews: 0`, and creating a
   brew should round-trip to Neon.

> Whenever you change `VITE_API_BASE_URL`, trigger a **rebuild** (not just
> restart) so Vite rebakes the bundle.

### 4. Cross-service CORS

After both URLs exist, update the backend env var:

```
CORS_ALLOWED_ORIGINS=https://<your-frontend>.onrender.com
```

Save → Render will restart the backend automatically.

### 5. Local one-command stack

Run the whole thing locally with the same images:

```bash
docker compose up --build
```

- Frontend: <http://localhost:5173>
- Backend:  <http://localhost:8080/api/brews>
- Postgres: `localhost:5432` (user `brewuser` / password `brewpass`)

Data is persisted in the `pgdata` Docker volume. Stop with `Ctrl+C`, tear
down with `docker compose down -v`.

---

## Option 2 — Native Java + Static Site on Render (no Docker)

### Backend — Render Web Service (Java)

- **Root Directory:** `backend`
- **Environment:** `Java`
- **Build Command:** `mvn -DskipTests package`
- **Start Command:** `java -jar target/coffee-brew-log.jar`
- Env vars: same as Option 1.

### Frontend — Render Static Site

- **Root Directory:** `frontend`
- **Build Command:** `yarn install --frozen-lockfile && yarn build`
- **Publish Directory:** `dist`
- Env var: `VITE_API_BASE_URL=https://<your-backend>.onrender.com`
- Add a **Rewrite Rule**: `/*` → `/index.html` (SPA fallback).

---

## Post-deploy checklist

- [ ] `GET /api/brews` returns `200`.
- [ ] Frontend page title updates to `Brews: 0` on first load.
- [ ] Creating a brew via the UI persists after refresh.
- [ ] Filter dropdown and sort dropdown work.
- [ ] Editing / deleting a brew updates the list instantly.
- [ ] Direct-hit `/new` loads the form (SPA rewrite is working).
- [ ] `JPA_DDL_AUTO` flipped to `validate` after schema stabilises.

## Troubleshooting

- **CORS error in browser console.** `CORS_ALLOWED_ORIGINS` must equal the
  exact frontend origin (no trailing slash, comma-separate multiples).
- **Backend can't reach Neon.** Ensure `?sslmode=require` is in the JDBC
  URL. Neon rejects plaintext connections.
- **Frontend loads but 404s the API.** You rebuilt without setting the
  build arg. Trigger a fresh deploy with `VITE_API_BASE_URL` set.
- **First request is slow.** Render's free tier sleeps after 15 min of
  inactivity; the first hit after sleep can take ~30 s.
- **Docker build times out on Render free tier.** Retry — Maven's first
  cold build fetches a lot of dependencies; subsequent builds are cached.
