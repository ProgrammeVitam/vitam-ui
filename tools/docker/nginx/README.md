# Development reverse proxy

VitamUI under a single origin, as in deployed environments: the single
frontend application (Angular project `portal`) at `https://dev.vitamui.com/`,
with every feature as one of its routes (`/identity`, `/identity-admin`,
`/referential`, `/ingest`, `/archive-search`, `/collect`, `/pastis`), the
design system under `/design-system/`, the APIs under `/<app>-api/`
(api-gateway, mTLS), CAS under `/cas/`, and Mongonaut, the MongoDB web UI
of `tools/docker/mongo`, under `/mongonaut-mongo-vitamui/` as on deployed
environments.

## Prerequisites

1. `127.0.0.1    dev.vitamui.com` in `/etc/hosts`.
2. Dev certificates generated: `cd dev-deployment && ./generate_certs.sh`.
3. api-gateway on `127.0.0.1:8070` and cas-server on `127.0.0.1:8080`.
4. Frontends available: dev server started, or dists built — see the two
   sections below.

## Commands

```bash
cd tools/docker/nginx

./vitamui-nginx.sh up        # checks prerequisites, starts
./vitamui-nginx.sh status    # state, probe, URL table with live/dist per app
./vitamui-nginx.sh down
```

Overrides: copy `.env.example` to `.env` (git-ignored).

## Building the frontends

```bash
cd ui/ui-frontend
npm run build:portal:dev          # ✔ the single application (add build:design-system:dev for the design system)
npm run build:allModules          # ✘ NOT for local use (production build)
```

A production build (`build:allModules`, `build:portal`) excludes
`config-dev.json` by design (ansible provides the configuration on deployed
environments). Served locally it fails like this:

```
GET https://dev.vitamui.com/assets/config.json      404
GET https://dev.vitamui.com/<app>-api/...           401
```

If you see this, rebuild with the `:dev` script. `./vitamui-nginx.sh up` also
warns about it (`dist/ without config-dev.json`).

## Live / dist

Each application can be served from two sources, and nginx picks one
automatically on every request:

- **live** — the app's Angular dev server is running (`npm run start:vitamui`
  on port 4200, `npm run start:design-system` on port 4242): nginx proxies to
  it, with hot reload;
- **dist** — no dev server on the app's port: nginx serves the built files
  from `ui/ui-frontend/dist/portal/` or `ui/ui-frontend/dist/design-system/`.

Nothing to configure or toggle — start a dev server and the app goes live at
the next page load, stop it (Ctrl+C) and it falls back to its dist:

```bash
cd ui/ui-frontend && npm run start:vitamui   # the application and all its features go live
```

The URL never changes, and API calls are always routed by nginx to the
api-gateway (the dev server never sees them), each with the client
certificate of its security context as in `frontend_apis`
(`deployment/roles/nginx_webapp/defaults/main.yml`). `/identity-admin-api` is
rewritten to `/identity-api` and presents `ui-identity-admin`. The dev
database must register the certificate of each context, as the V10.1 database
scripts do (restart it with `tools/docker/mongo/restart_dev.sh` if
`/identity-api` is rejected by the api-gateway).
`./vitamui-nginx.sh status` shows the current mode of each app: `live (:port)`,
`dist`, or `no dist (404)` when the app has neither.

## Tests

Non-regression tests, to run when modifying the nginx configuration:

```bash
./tests/run-tests.sh            # isolated stack + stub upstreams, ~98 checks
```
