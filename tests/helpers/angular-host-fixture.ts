import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test as base} from '@playwright/test';
import {preview} from 'vite';
import {buildHostFixture} from '../../scripts/build-host-fixture.mjs';

export const test = base.extend<{}, {angularHostUrl: string}>({
  angularHostUrl: [async ({}, use) => {
    const scratch = await mkdtemp(join(tmpdir(), 'baft-browser-host-'));
    try {
      const root = buildHostFixture(scratch, 'angular');
      const server = await preview({configFile: false, logLevel: 'silent', build: {outDir: join(root, 'dist')},
        preview: {host: '127.0.0.1', port: 0}});
      try {
        await use(server.resolvedUrls!.local[0]);
      } finally {
        await new Promise<void>((resolve, reject) => server.httpServer.close(error => error ? reject(error) : resolve()));
      }
    } finally {
      await rm(scratch, {recursive: true, force: true, maxRetries: 10, retryDelay: 100});
    }
  }, {scope: 'worker', timeout: 120_000}],
});

export {expect} from '@playwright/test';
