import {spawnSync} from 'node:child_process';
import {cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
const npm = process.env.npm_execpath;
if (!npm) throw Error('Run this script using npm run test:vue-compat.');
const matrix = [
  '3.0.0', '3.0.11', '3.1.0', '3.1.5', '3.2.0', '3.2.47', '3.3.0', '3.3.13',
  '3.4.0', '3.4.38', '3.5.0', '3.5.46', '3.6.0-rc.17',
];
const versions = process.argv.length > 2 ? [...new Set(process.argv.slice(2))] : matrix;
for (const version of versions) if (!matrix.includes(version)) throw Error(`Vue ${version} is not in the matrix (${matrix.join(', ')}).`);
const tsc = require.resolve('typescript/bin/tsc');
const tsx = require.resolve('tsx/cli');

function run(args, cwd, env = process.env) {
  const result = spawnSync(process.execPath, args, {cwd, env, stdio: 'inherit'});
  if (result.error) throw result.error;
  if (result.status !== 0) throw Error(`Command failed (${result.signal ?? result.status}): ${args.join(' ')}`);
}

// Copy sources, not symlinks: both TypeScript and esbuild must resolve Vue from the consumer.
const scratch = mkdtempSync(join(tmpdir(), 'baft-vue-matrix-'));
try {
  for (const version of versions) {
    console.log(`\n=== Vue ${version} ===`);
    const consumer = join(scratch, version);
    mkdirSync(consumer);
    writeFileSync(join(consumer, 'package.json'), JSON.stringify({private: true, type: 'module'}));
    for (const path of ['vue', 'shared', 'grid', 'examples/component-catalog.ts', 'examples/editor-labels.ts', 'examples/example-code.ts', 'examples/gallery-art.ts', 'examples/vue-demos', 'tests/fixtures/vue-compatibility.ts']) {
      const destination = join(consumer, path);
      mkdirSync(dirname(destination), {recursive: true});
      cpSync(join(root, path), destination, {recursive: true});
    }
    writeFileSync(join(consumer, 'tsconfig.json'), JSON.stringify({extends: './vue/tsconfig.json',
      files: ['vue/index.ts', 'tests/fixtures/vue-compatibility.ts']}));
    run([npm, 'install', '--no-package-lock', '--prefer-offline', '--ignore-scripts', '--no-audit', '--no-fund', '--save-exact',
      `vue@${version}`, `@vue/server-renderer@${version}`], consumer);
    run([tsc, '-p', 'tsconfig.json', '--pretty', 'false'], consumer);
    run([tsx, '--test', 'tests/vue-compatibility.test.tsx'], root, {...process.env,
      BAFT_VUE_COMPAT_ROOT: consumer, BAFT_VUE_COMPAT_VERSION: version});
  }
} finally {
  rmSync(scratch, {recursive: true, force: true, maxRetries: 10, retryDelay: 100});
}
