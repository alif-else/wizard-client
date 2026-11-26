# wizard-client

Small Express API backed by Postgres.

## Run

```bash
npm install
cp .env.example .env   # adjust if needed
npm run db:up          # starts Postgres in Docker on :5432
npm run dev            # API on http://localhost:4000
```

## Endpoints

- `GET /` returns `hello`
- `GET /api/name` returns `{ "name": "eypatch wizard" }`
- `GET /api/health` checks the Postgres connection
