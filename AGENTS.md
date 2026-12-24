# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Project Overview

Vitam-UI is a full-stack application for managing digital archives (archives numériques). It consists of:
- **Backend**: Java 21 + Spring Boot 4.1.1 (Maven multi-module)
- **Frontend**: Angular 21 (multi-project workspace) + vitamui-library (shared component library)
- **Authentication**: CAS Server (Apereo CAS)
- **Database**: MongoDB
- **Target**: French government archival system (VITAM project)

## Build Commands

### Backend (Maven)

```bash
# Build all Java modules (no frontend)
mvn clean install

# Build with frontend in dev mode (no optimization, headless Chrome tests)
mvn clean install -Pdev

# Build with frontend for production (optimized)
mvn clean install -Pprod

# Skip tests (compile tests but don't run)
mvn clean install -DskipTests
# Skip test compilation + execution and AOT test processing (Spring Boot 4.1+)
mvn clean install -Dmaven.test.skip=true

# Run a single backend module (from its directory)
cd api/api-iam/iam && mvn clean spring-boot:run

# Run with a specific profile
mvn clean spring-boot:run -Pdev
```

### Frontend (Angular)

```bash
# Install dependencies
cd ui/ui-frontend && npm install

# Start the apps (requires SSL certs in dev-deployment/)
npm run start:vitamui        # Port 4200 — the single app (project `portal`), every feature included
npm run start:design-system  # Port 4242

# Build the single app (and the PASTIS standalone app, served by api-pastis/pastis-standalone)
npm run build:portal
npm run build:pastis-standalone

# Run the tests or the lint of a single project (feature projects only have test and lint targets)
npm run test:identity
npm run lint:identity
# etc.
```

## Architecture

### Backend Module Structure

Each API module (e.g., `api-iam`, `api-ingest`) follows this pattern:
- `iam/` - Main Spring Boot application (server)
- `iam-client/` - Client library for other services to call this API
- `iam-commons/` - Shared models/DTOs between client and server
- `iam-security/` - Security-specific code (for IAM module)

Root modules:
- `commons/` - Shared libraries (api, rest, mongo, security, vitam, utils, test, logbook)
- `api/` - Backend API services (iam, ingest, archive-search, referential, security, gateway, pastis, collect)
- `cas/` - CAS authentication server
- `bom/` - Bill of Materials (dependency versions)

### Frontend Structure

`ui/ui-frontend/` is an Angular multi-project workspace:
- `projects/portal/` - The single frontend application (`npm run start:vitamui`): hosts every feature project below as a lazy-loaded route. The feature projects are not built on their own (no `build`/`serve` targets): they expose their routes in `<app>.routes.ts`, and their tests and lint run on their own
- `projects/identity/` - User/identity management
- `projects/ingest/` - Archive ingestion
- `projects/archive-search/` - Archive search
- `projects/referential/` - Reference data management
- `projects/collect/` - Collection management
- `projects/pastis/` - PASTIS feature, also built as the PASTIS standalone app (`build:pastis-standalone`)
- `projects/design-system/` - Component documentation
- `projects/vitamui-library/` - Shared Angular component library, never built on its own: the `vitamui-library` and `vitamui-library/testing` path aliases (root `tsconfig.json`) point to its sources, which each app compiles directly

### Key Patterns

- **API clients**: Generated/defined in `*-client` modules using OpenAPI. Clients connect to VITAM backend services.
- **Security**: CAS-based SSO. `api-security` module handles auth. Frontend uses `angular-oauth2-oidc`.
- **MongoDB**: Used for persistence. `commons-mongo` provides base repository/entity classes.
- **VITAM integration**: `commons-vitam` module wraps VITAM API calls. Backend services translate between Vitam-UI domain and VITAM APIs.
- **Frontend proxy**: an nginx reverse proxy in `tools/docker/nginx/` proxies API calls to backend services during development (see its README).

### Configuration

- Backend configs: `src/main/resources/application.yml` and `application-dev.yml` in each API module
- Frontend environments: `projects/<app>/src/environments/environment.ts`
- Dev certs: `dev-deployment/environments/certs/` (required for HTTPS in development)

## Development Workflow

### Running Full Stack Locally

1. Start MongoDB: `cd tools/docker/mongo && ./restart_dev.sh`
2. Start SMTP (optional): `cd tools/docker/mail && ./start.sh`
3. Start CAS: `cd cas/cas-server && ./run.sh` — or, to log in with an email and no password, the dev-only mock `tools/cas-mock/start.sh` (see its README)
4. Start backend APIs (in order): security → iam → others
5. Start the frontend: `npm run start:vitamui` (and `npm run start:design-system` if needed)

### Prerequisites for Dev

- JDK 21
- Maven 3.9+
- Node.js (version in `.nvmrc`: 21)
- MongoDB running locally
- Add `127.0.0.1 dev.vitamui.com` to `/etc/hosts`
- Install SSL certs in browser from `dev-deployment/environments/certs/`

## Testing

### Backend Tests

```bash
# Run all backend tests
mvn clean test

# Run tests for a single module
cd api/api-iam/iam && mvn test

# Integration tests (requires full environment)
mvn clean verify -Pdev-it        # Development environment
mvn clean verify -Pintegration   # Jenkins environment
```

### Frontend Tests

```bash
cd ui/ui-frontend

# Run all tests (headless)
npm test

# Run tests for a specific app
npm run test:portal

# Watch mode for a specific app
npm run test:identity -- --watch
```

## Code Style

- **Java**: Spotless with Prettier Java plugin (120 char line length, 4-space indent). Do NOT hand-format Java code or hand-prune imports: run `mvn spotless:apply` from the touched module's directory, then verify with `mvn spotless:check -Dspotless.check.skip=false`.
- **TypeScript/HTML**: ESLint + Prettier. Run `npm run prettier` to format.
- **License headers**: All Java and TS files require license headers (checked by `license-maven-plugin`).

## Commit Message Convention

- Messages must be in **English**.
- Every commit message must include a **Tuleap ticket number** matching `#[0-9]{4,5}` (e.g. `#12345`). This is enforced on pull requests by `.github/workflows/commit-message-check.yml`.
- Recommended format: `Story #XXXXX: <imperative description>` (e.g. `Story #12345: Clean code - foo bar`).

## Pull Requests

- The pull request description must be written in **French** (the title follows the commit message convention).
- Every pull request must have a **milestone**: the current iteration (`IT NNN`), i.e. the open milestone with the nearest due date. List them with `gh api repos/ProgrammeVitam/vitam-ui/milestones --jq '.[] | "\(.title)\t\(.due_on)"'` and pass `--milestone "IT NNN"` to `gh pr create`.

## Maven Profiles

- `dev` - Full build with frontend, dev optimizations
- `prod` - Full build with frontend, production optimizations
- `vitam` - For internal Vitam developers (uses private Nexus repos)
- `swagger` - Generate Swagger JSON files

## MCP Servers

`.mcp.json` declares `vitam-ui`, a Docker MCP gateway shared by all Claude Code sessions, which runs the `sonarcloud` (SonarCloud, read-only) and `angular-cli` servers in a container for each tool call, plus two servers started by each session: `chrome-devtools` (drives Chrome to debug the apps run in dev mode) and `mongodb` (dev MongoDB, read-only). Setup, limits and troubleshooting: [`tools/docker/mcp/README.md`](tools/docker/mcp/README.md).

- Start Claude Code from the repository root: project MCP servers are only loaded from the `.mcp.json` of the directory where it is started.
- If `vitam-ui` fails to connect, the gateway is probably not running or not configured: point the user to `tools/docker/mcp/README.md` (`./start.sh`, `SONARQUBE_TOKEN` and `MCP_GATEWAY_AUTH_TOKEN` in the `env` block of `.claude/settings.local.json`).

## Important Notes

- Frontend apps run on HTTPS with self-signed certs in dev. Browser must trust certs from `dev-deployment/environments/certs/`.
- Backend APIs expect `dev.vitamui.com` hostname (configure in `/etc/hosts`).
- Authentication needs cas-server or, in development, the CAS mock (`tools/cas-mock/`): both listen on port 8080, start only one.
- `vitamui-library` needs no separate build or watch: apps compile its sources directly. Apps must import it only through its public entry points (`vitamui-library`, `vitamui-library/testing`), which is enforced by ESLint (`eslint-plugin-boundaries`).
- Angular apps use `--openssl-legacy-provider` flag for Node.js compatibility.
