import {spawnSync} from 'node:child_process';
import {mkdtempSync, rmSync} from 'node:fs';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildHostFixture, hosts} from './build-host-fixture.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
const scratch = mkdtempSync(join(tmpdir(), 'baft-hosts-'));
try {
  console.log(`Node ${process.version}`);
  const args = Object.entries(hosts).flatMap(([name, host]) => [host.label, buildHostFixture(scratch, name)]);
  const result = spawnSync(process.execPath, [require.resolve('tsx/cli'), 'tests/fixtures/hosts/browser-smoke.ts', ...args],
    {cwd: root, stdio: 'inherit'});
  if (result.error) throw result.error;
  if (result.status !== 0) throw Error(`Host browser smoke failed (${result.signal ?? result.status})`);
} finally {
  rmSync(scratch, {recursive: true, force: true, maxRetries: 10, retryDelay: 100});
}

console.log('\nIndependent host checks completed for React, Angular and Vue.');
