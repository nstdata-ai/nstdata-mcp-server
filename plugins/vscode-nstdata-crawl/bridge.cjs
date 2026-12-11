const fs = require('node:fs');
const path = require('node:path');

async function main() {
  const cache = process.argv[2];
  if (!cache || !path.isAbsolute(cache)) throw new Error('Expected an absolute account cache path.');
  process.umask(0o077);
  fs.mkdirSync(cache, { recursive: true, mode: 0o700 });
  process.env.MCP_REMOTE_CONFIG_DIR = cache;
  const proxy = require.resolve('mcp-remote/dist/proxy.js');
  process.argv = [process.execPath, proxy, 'https://mcp.nstdata.io/crawl',
    '--host', '127.0.0.1', '--transport', 'http-only',
    '--static-oauth-client-metadata', JSON.stringify({
      client_name: 'Nstdata Crawl for VS Code', scope: 'crawl:use offline_access',
      token_endpoint_auth_method: 'none',
    })];
  await import(require('node:url').pathToFileURL(proxy).href);
}
main().catch(() => { console.error('Could not start the Nstdata Crawl account connection.'); process.exitCode = 1; });
