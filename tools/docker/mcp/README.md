# MCP servers for Claude Code

A single [Docker MCP gateway](https://github.com/docker/mcp-gateway) (`vitamui-mcp-gateway` container, about 10 MB of RAM) is shared by all Claude Code sessions, declared as the `vitam-ui` server in the `.mcp.json` of the repository root. It exposes the tools of:

- `sonarcloud`: SonarCloud (SonarQube Cloud), organization `programmevitam-1`, read-only (`sonarsource/sonarqube-mcp` image);
- `angular-cli`: Angular CLI MCP server of `ui/ui-frontend` (version of the workspace `node_modules`, run in a `node:22-slim` container), with the `modernize` experimental tool.

The servers are not running between calls: the gateway starts a container for each tool call and removes it afterwards (about 1 s for `angular-cli`, 8 to 15 s for `sonarcloud`). It also starts each server once when it starts itself, to list their tools.

The servers that keep a state between calls or work with the host are declared directly in `.mcp.json` and started by each Claude Code session, outside the gateway (Node.js must be in the `PATH` of Claude Code):

- `chrome-devtools`: drives a Chrome browser to debug the apps run in dev mode (see [Chrome DevTools](#chrome-devtools));
- `mongodb`: read-only access to the dev MongoDB (see [MongoDB](#mongodb)).

## Setup

1. Generate a SonarCloud token: *My Account → Security → Generate Tokens* (a "User" token is enough).
2. Declare the secrets and approve the server in `.claude/settings.local.json` (git-ignored, keep it readable by you only with `chmod 600`). `MCP_GATEWAY_AUTH_TOKEN` is any random value, for instance `openssl rand -hex 24`:

   ```json
   {
     "env": {
       "SONARQUBE_TOKEN": "<SonarCloud token>",
       "MCP_GATEWAY_AUTH_TOKEN": "<random value>",
       "MDB_MCP_CONNECTION_STRING": "mongodb://mongod_dbuser_admin:<password>@localhost:27018/?authSource=admin&directConnection=true"
     },
     "enabledMcpjsonServers": ["vitam-ui", "chrome-devtools", "mongodb"]
   }
   ```

3. Run `./start.sh`.
4. Start Claude Code from the repository root and check that the servers are connected with `/mcp`.

The gateway restarts with Docker (`--restart unless-stopped`). Stop it with `./stop.sh`. Run `./start.sh` again after changing the secrets or `catalog.yaml`, or after moving the repository: the gateway uses the copy of `catalog.yaml` made by `start.sh` in `runtime/`.

## Chrome DevTools

[`chrome-devtools-mcp`](https://github.com/ChromeDevTools/chrome-devtools-mcp) lets Claude Code navigate, click, fill forms, take screenshots, read the console and the network requests, evaluate JavaScript and record performance traces in Chrome.

On its first tool call, it opens a Chrome window with a dedicated profile (`~/.cache/chrome-devtools-mcp/chrome-profile`), kept between sessions:

1. Start the backend and the app to debug (`npm run start:<app>`).
2. Ask Claude Code to open the app through the development reverse proxy ([`tools/docker/nginx`](../nginx/README.md)), e.g. `https://dev.vitamui.com/` for the portal or `https://dev.vitamui.com/<app>/`, or on its dev server port, e.g. `https://dev.vitamui.com:4200`.
3. Log in through CAS in this window the first time (with the CAS mock, [`tools/cas-mock`](../../cas-mock/README.md), an email is enough): the session cookies are kept in the profile. On Linux, the certificates of `dev-deployment/environments/certs/` installed in the NSS database (`~/.pki/nssdb`) are trusted by this profile too.

The window is closed with the Claude Code session. Only one session at a time can use the profile. Usage statistics and the sending of URLs to the Chrome UX Report API are disabled.

## MongoDB

[`mongodb-mcp-server`](https://github.com/mongodb-js/mongodb-mcp-server) lets Claude Code list the databases and collections of the dev MongoDB started by `tools/docker/mongo`, infer their schema, and run `find`, `count`, `aggregate` and `explain` queries, for instance to check the IAM data (customers, groups, profiles, users) or to prepare a migration script.

- It runs with `--readOnly`: the tools that create, update or delete data are not registered, and `aggregate` rejects the `$out` and `$merge` stages.
- The tools querying the external MongoDB Assistant knowledge base (`search-knowledge`, `list-knowledge-sources`) and managing local Atlas deployments (`atlas-local-*`) are disabled.
- It connects with `MDB_MCP_CONNECTION_STRING`, inherited from the `env` block of `.claude/settings.local.json`. The `mongod_dbuser_admin` account of `tools/docker/mongo/mongo_vars_dev.yml` sees all the databases; `directConnection=true` is required because the replica set advertises the `vitamui-mongo` container host name.
- Telemetry is disabled.

## Files

- `catalog.yaml`: definition of the MCP servers.
- `angular-mcp.mjs`: starts the Angular CLI MCP server, hiding the "roots" capability that the gateway advertises without providing any roots.
- `start.sh`: reads `SONARQUBE_TOKEN` and `MCP_GATEWAY_AUTH_TOKEN` from the `env` block of `.claude/settings.local.json`. Claude Code also expands `MCP_GATEWAY_AUTH_TOKEN` from there in the `Authorization` header declared in `.mcp.json`.
- `runtime/` (git-ignored): files generated by `start.sh` for the gateway (copy of `catalog.yaml`, configuration, secrets).

## Limits

- `start.sh` needs bash and python3: Linux, macOS and WSL.
- The variables of the `env` block of `.claude/settings.local.json` are visible to all the commands run by Claude Code.
- `angular-cli`: the `build`, `test`, `e2e` and `devserver.*` experimental tools are not enabled, as they would run in the container (no browser, dev server ports not published): use the `npm run` commands. On macOS, the host `node_modules` contain native binaries for macOS, not Linux, which the `modernize` migrations may need.

## Troubleshooting

- `vitam-ui` fails to connect in `/mcp`: the gateway is not running (`docker ps`, then `./start.sh`) or `MCP_GATEWAY_AUTH_TOKEN` is missing from `.claude/settings.local.json` (Claude Code must be restarted after changing it).
- A server or a tool is missing, or a tool call fails: see the gateway logs, `docker logs vitamui-mcp-gateway` (a `Can't start …` line gives the reason why a server is unavailable).
- `chrome-devtools` or `mongodb` fails to connect with `Executable not found in $PATH: "npx"`: Claude Code was started by an application launched outside your shell (e.g. IntelliJ started from the desktop), so a Node.js installed with nvm is not in its `PATH`. Start the application from a shell where Node.js is available, or make `npx` available outside the shell, e.g. with an `npx` script in `~/.local/bin` that loads nvm.
