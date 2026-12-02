// Starts the Angular CLI MCP server of the ui/ui-frontend workspace, found from the location of this script.
// The Docker MCP gateway advertises the "roots" capability but returns no roots, so `list_projects`
// would find no workspace: hide this capability so that the server falls back to its working directory.
// Only the "modernize" experimental tool is enabled: build, test, e2e and devserver.* cannot work in the container
// (no browser, dev server ports not published).
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const server = spawn(process.execPath, ['node_modules/@angular/cli/bin/ng.js', 'mcp', '--experimental-tool', 'modernize'], {
  cwd: fileURLToPath(new URL('../../../ui/ui-frontend/', import.meta.url)),
  stdio: ['pipe', 'inherit', 'inherit'],
});

createInterface({ input: process.stdin })
  .on('line', (line) => {
    try {
      const message = JSON.parse(line);
      if (message.method === 'initialize' && message.params?.capabilities?.roots) {
        delete message.params.capabilities.roots;
        line = JSON.stringify(message);
      }
    } catch {
      // Not JSON: forward as is
    }
    server.stdin.write(line + '\n');
  })
  .on('close', () => server.stdin.end());

server.on('exit', (code) => process.exit(code ?? 0));
