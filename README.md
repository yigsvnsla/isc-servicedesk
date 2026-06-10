# ISC ServiceDesk — Integration Bridge

Puente bidireccional entre Kaneo (kanban) y LibreDesk (helpdesk) vía webhooks.

## Stack

- **Runtime:** Bun 1.x
- **Framework:** ElysiaJS
- **Puerto:** 3000
- **Endpoints:** `GET /health`, `POST /webhooks/kaneo`, `POST /webhooks/libredesk`

## Desarrollo

### Modo host (solo bridge, sin webhooks entrantes)

```bash
bun install
bun run dev          # hot-reload en :3000
```

Requiere `.env` con `localhost`:

```
KANEO_API_URL=http://localhost:5173/api
LIBREDESK_API_URL=http://localhost:9090/api/v1
```

### Modo compose (webhooks desde Kaneo/LibreDesk funcionan)

Override con hot-reload (source montado, `bun --watch`). Sin SSRF:

```bash
podman compose -f .docker/compose.yml -f .docker/compose.override.yml up -d
# Editar src/*.ts → bun reinicia automático
```

LibreDesk webhook → `http://elysia:3000/webhooks/libredesk`
Kaneo webhook → `http://elysia:3000/webhooks/kaneo`

`.env` usa nombres internos (default):

```
KANEO_API_URL=http://kaneo:1337/api
LIBREDESK_API_URL=http://libredesk:9090/api/v1
```

## Build

```bash
bun run build        # → dist/index.js (~744KB bundle)
podman build -f .docker/Containerfile -t isc-elysia:dev .
```

## Producción (Podman Compose)

```bash
podman compose -f .docker/compose.yml up -d
curl http://localhost:3000/health
```

Sin override → build runner stage (slim).

## CI/CD (GitHub Actions)

`.github/workflows/ci.yml` se activa en push a `main`/`develop` y tags `v*`:

| Paso         | Qué hacer                                     |
|-------------|----------------------------------------------|
| **lint**    | `bun install` + smoke test del servidor       |
| **build-push** | `bun build` + Docker buildx + push a GHCR |
| **Trivy**   | Escanea vulnerabilidades HIGH/CRITICAL        |

## Versioning

Tags git semver (`v0.1.0`) → imágenes Docker:

```
ghcr.io/anomalyco/isc-servicedesk:0.1.0
ghcr.io/anomalyco/isc-servicedesk:0.1
ghcr.io/anomalyco/isc-servicedesk:sha-<commit>
ghcr.io/anomalyco/isc-servicedesk:latest   (solo main)
```

### Crear release

```bash
# 1. Actualizar version en package.json
# 2. Commit + tag
git tag v0.2.0
git push origin v0.2.0   # CI construye y pushea automáticamente
```

## Rollback

```bash
podman pull ghcr.io/anomalyco/isc-servicedesk:v0.1.0
podman tag ghcr.io/anomalyco/isc-servicedesk:v0.1.0 ghcr.io/anomalyco/isc-servicedesk:latest
podman compose -f .docker/compose.yml up -d elysia
curl -f http://localhost:3000/health
```

## Arquitectura

```
LibreDesk ──webhook──▶ Elysia (:3000) ──API──▶ Kaneo
Kaneo     ──webhook──▶ Elysia (:3000) ──API──▶ LibreDesk
```

Config via `.env` (ver `.env.example`).
