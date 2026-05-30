# ISC ServiceDesk — agent guide

Infrastructure-as-code repo. No application code, no tests, no build system.

## Infrastructure

All services run via **Podman** (not Docker). Commands must run from repo root (where `.env` lives):

```bash
podman compose -f .docker/compose.yml up -d
podman compose -f .docker/compose.yml down
podman compose -f .docker/compose.yml logs -f <service>
```

## Services

| Service    | Container name       | Port(s)  | Resource limits     | Notes                               |
|------------|----------------------|----------|---------------------|-------------------------------------|
| PostgreSQL | `isc_shared_db`      | —①      | 384M / 1.0 CPU      | v16-alpine, DB init via sidecar     |
| Redis      | `isc_shared_redis`   | —①      | 96M / 0.25 CPU      | v7-alpine, no RDB/AOF, LRU eviction |
| Kaneo      | `isc_kaneo_app`      | 5173     | 256M / 0.75 CPU     | kanban board                        |
| LibreDesk  | `isc_libredesk_app`  | 9090     | 256M / 0.75 CPU     | helpdesk, reads config from env     |
| MinIO      | `isc_minio_storage`  | 9000     | 256M / 0.5 CPU      | S3-compatible (console 9001 interno)|

① Postgres (5432) and Redis (6379) are **not exposed** to the host — only accessible via the internal compose network.

## Resource limits

Every service has `deploy.resources.limits` to prevent any container from starving the host. These are set conservatively for a machine with ~31 GB RAM / 8 cores.

## Logging

All containers use `json-file` driver with `max-size: 10m` and `max-file: 3` to prevent disk fill-up.

## Configuration

All vars live in `.env` at the repo root. LibreDesk uses `LIBREDESK_` env vars with `__` as separator. Kaneo uses standard `DATABASE_URL`, `REDIS_URL`, etc.

## Database init

`libredesk-db-init` is a one-shot sidecar (postgres:16-alpine image) that creates `libredesk_db` and `kaneo_db` if they don't exist. It depends on postgres being healthy and runs before libredesk starts.

```bash
podman compose -f .docker/compose.yml logs libredesk-db-init
```

## Container conventions

- All containers prefixed `isc_`
- Labels `app=isc-servicedesk` and `tier={data,app,init,storage}` for filtering
- LibreDesk runs `--install --upgrade` on start via compose `command`
- LibreDesk uploads stored on local volume (`libredesk_uploads`)

## Setup

```bash
podman compose -f .docker/compose.yml up -d
```

Healthchecks run every 30s (except Kaneo at 60s start_period).

## Solución de problemas

### `libredesk-db-init` falla con "no password supplied"

Asegúrate de ejecutar `podman compose` desde la raíz del repo (donde está `.env`):

```bash
podman compose -f .docker/compose.yml down
podman compose -f .docker/compose.yml up -d
```

### Verificar límites de recursos

```bash
podman stats --no-stream
```
