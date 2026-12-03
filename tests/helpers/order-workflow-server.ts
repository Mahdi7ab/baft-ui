import {execFile} from 'node:child_process';
import {mkdir, mkdtemp, rm} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {join, resolve} from 'node:path';
import {promisify} from 'node:util';

const run = promisify(execFile);
const require = createRequire(import.meta.url);
const config = 'examples/workflows/vite.config.ts';

export async function startOrderWorkflowServer() {
  const ngc = require.resolve('@angular/compiler-cli/package.json').replace(/package\.json$/, 'bundles/src/bin/ngc.js');
  const {build, preview} = await import('vite');
  await mkdir('dist', {recursive: true});
  const scratch = await mkdtemp(resolve('dist/.order-workflow-test-'));
  const compiled = join(scratch, 'compiled');
  let server: Awaited<ReturnType<typeof preview>> | undefined;
  const close = async () => {
    try {
      const http = server?.httpServer;
      if (http) await new Promise<void>((resolve, reject) => http.close(error => error ? reject(error) : resolve()));
    } finally {
      await rm(scratch, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
    }
  };
  try {
    await run(process.execPath, [ngc, '-p', 'examples/workflows/tsconfig.angular.json', '--outDir', compiled]);
    const options = {configFile: config, logLevel: 'silent' as const, build: {outDir: join(scratch, 'site')},
      resolve: {alias: {'/order-workflow-angular-entry.js': join(compiled, 'examples/workflows/angular/main.js')}}};
    await build(options);
    server = await preview({...options, preview: {host: '127.0.0.1', port: 0}});
    return {base: server.resolvedUrls!.local[0], close};
  } catch (error) {
    await close();
    throw error;
  }
}
