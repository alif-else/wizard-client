# wizard-client

Small Express API backed by Postgres.

## Run

```bash
npm install
cp .env.example .env   # adjust if needed
npm run db:up          # starts Postgres in Docker on :5432
npm run dev            # API on http://localhost:4000
```

Or run everything in Docker (this is how production runs):

```bash
docker compose up -d --build   # API on http://localhost:4000, Postgres on :5432
```

## Deploy

Pushing to `main` runs CI, then SSHes to the server and runs
`docker compose up -d --build` in `/srv/wizard/api`. The server needs Docker,
git, and a `.env` file in that folder with `POSTGRES_PASSWORD` and `CORS_ORIGIN`.

## Endpoints

- `GET /` returns `hello`
- `GET /api/name` returns `{ "name": "eypatch wizard" }`
- `GET /api/health` checks the Postgres connection
