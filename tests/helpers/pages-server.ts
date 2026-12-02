import assert from 'node:assert/strict';
import {once} from 'node:events';
import {readFile, stat} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname} from 'node:path';

const dist = new URL('../../dist/demo/', import.meta.url);
const mount = '/baft-ui/';
const types = new Map([
  ['.json', 'application/json; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'], ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'], ['.woff2', 'font/woff2'], ['.svg', 'image/svg+xml'], ['.txt', 'text/plain; charset=utf-8'],
]);

export async function startPagesServer() {
  const index = await stat(new URL('index.html', dist)).catch(() => null);
  assert.ok(index?.isFile(), 'Missing dist/demo/index.html; run npm run build first');
  // Serve only the built files under the Pages prefix, without fallback for missing assets.
  const server = createServer(async (request, response) => {
    const path = new URL(request.url ?? '/', 'http://localhost').pathname;
    const file = path === mount ? 'index.html' : path.slice(mount.length);
    if (!path.startsWith(mount) || (file !== 'index.html' && file !== 'revision.json' && !/^assets\/(?:[\w-]+\/)*[\w.-]+$/.test(file))) {
      response.writeHead(404).end();
      return;
    }
    const data = await readFile(new URL(file, dist)).catch(() => null);
    if (data === null) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, {'Content-Type': types.get(extname(file)) ?? 'application/octet-stream'}).end(data);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  return {
    base: `http://127.0.0.1:${address.port}${mount}`,
    close: () => new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve())),
  };
}
