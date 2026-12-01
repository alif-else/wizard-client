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

Pushing to `main` runs CI, builds the image and pushes it to
`ghcr.io/alif-else/wizard-client` (tags `sha-<commit>` and `latest`). The deploy
job then copies `docker-compose.yml` to `/srv/wizard/api` on the server, pulls
that exact image and restarts it. The server needs only Docker and a `.env`
file in that folder with `POSTGRES_PASSWORD` and `CORS_ORIGIN=https://wizard.akiki.tech`.
The frontend should use `https://api.client.akiki.tech` as its API base URL.

## Endpoints

- `GET /` returns `hello`
- `GET /api/name` returns `{ "name": "eypatch wizard" }`
- `GET /api/health` checks the Postgres connection
