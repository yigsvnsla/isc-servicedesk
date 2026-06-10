# ISC ServiceDesk — agent guide

Two layers: **infrastructure** (Podman Compose) and **application** (Bun/Elysia integration bridge).

## Quick reference

```bash
# Dev server (Elysia on :3000)
bun run dev

# Infrastructure (production — builds runner stage)
podman compose -f .docker/compose.yml up -d
podman compose -f .docker/compose.yml down
podman compose -f .docker/compose.yml logs -f <service>

# Dev mode (hot-reload with mounted source)
podman compose -f .docker/compose.yml -f .docker/compose.dev.yml up -d
```

## Application (Bun + Elysia)

| What | How |
|------|-----|
| Runtime | Bun (not Node.js) — `bun run dev` alias of `bun run --watch src/index.ts` |
| Framework | ElysiaJS — entrypoint `src/index.ts`, port 3000 |
| Lockfile | `bun.lock` (ignore `package-lock.json`) |
| Tests | None (`npm test` is a no-op) |
| Lint/typecheck | None — verify manually via `bun run src/index.ts` |
| ElysiaJS skill | Installed at `.agents/skills/elysiajs/` — load with `skill` tool |

### Integration bridge (Kaneo ↔ LibreDesk)

The Elysia app connects Kaneo (kanban) and LibreDesk (helpdesk) bidirectionally via webhooks:

| Endpoint | Purpose |
|----------|---------|
| `POST /webhooks/libredesk` | Receives LibreDesk events → creates/updates Kaneo tasks |
| `POST /webhooks/kaneo` | Receives Kaneo events → creates/updates LibreDesk conversations |
| `GET /health` | Health check |

Event mapping lives in `src/mapping.ts`. API clients in `src/kaneo.ts` and `src/libredesk.ts`.

**Config**: Add these to `.env` (see `.env.example`):

```
KANEO_API_URL=http://kaneo:1337/api
KANEO_API_KEY=<from Kaneo Settings → Account → API Keys>
KANEO_WEBHOOK_SECRET=<shared secret>
KANEO_PROJECT_ID=<project where tasks are created>

LIBREDESK_API_URL=http://libredesk:9090/api/v1
LIBREDESK_API_KEY=<from Admin → Teammate → Agent → Edit>
LIBREDESK_API_SECRET=<corresponding secret>
LIBREDESK_WEBHOOK_SECRET=<shared secret>
```

**Setup in UIs**:
- **Kaneo**: Project Settings → Integrations → Generic Webhook → `http://elysia:3000/webhooks/kaneo`
- **LibreDesk**: Admin → Integrations → Webhooks → `http://elysia:3000/webhooks/libredesk`

## Infrastructure (Podman Compose)

All services run via **Podman** (not Docker). Must run from repo root where `.env` lives.

| Service | Container name | Port | Notes |
|---------|---------------|------|-------|
| PostgreSQL | `isc_shared_db` | —① | v16-alpine, DB init via sidecar |
| Redis | `isc_shared_redis` | —① | v7-alpine, no RDB/AOF, LRU eviction |
| Kaneo | `isc_kaneo_app` | 5173 | Kanban board |
| LibreDesk | `isc_libredesk_app` | 9090 | Helpdesk |
| MinIO | `isc_minio_storage` | 9000 | S3-compatible (console 9001) |

① Postgres (5432) and Redis (6379) **not exposed** to host — internal compose network only.

Compose files:
- `.docker/compose.yml` — production stack (builds `runner` stage, uses pre-built dist)
- `.docker/compose.dev.yml` — dev overrides (builds `deps` stage, mounts source, hot-reload via `--watch`)
- ⚠️ Always use explicit `-f .docker/compose.yml` for production. **Never** rely on auto-merge from `compose.override.yml` (now renamed to `compose.dev.yml`).

### DB init

`libredesk-db-init` is a one-shot sidecar that creates `libredesk_db` and `kaneo_db`:

```bash
podman compose -f .docker/compose.yml logs libredesk-db-init
```

### Conventions

- Containers prefixed `isc_`
- Labels `app=isc-servicedesk`, `tier={data,app,init,storage}`
- LibreDesk runs `--install --upgrade` on start
- LibreDesk uploads on local volume `libredesk_uploads`

## Configuration

All vars in `.env` at repo root. **Never commit `.env`** — copy `.env.example`.

- LibreDesk: `LIBREDESK_` prefix, `__` as separator (e.g. `LIBREDESK_APP__SERVER__ADDRESS`)
- Kaneo: standard `DATABASE_URL`, `REDIS_URL`, etc.
- ⚠️ `.env` contains live SMTP credentials — handle with care

## Troubleshooting

### `libredesk-db-init` fails with "no password supplied"

Run `podman compose` from repo root (where `.env` is):

```bash
podman compose -f .docker/compose.yml down
podman compose -f .docker/compose.yml up -d
```

### Check resource usage

```bash
podman stats --no-stream
```
