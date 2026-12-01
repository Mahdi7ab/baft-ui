import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const exporter = fileURLToPath(new URL('../scripts/export-design-tokens.mjs', import.meta.url));
const run = (script: string, ...args: string[]) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });

test('repository token inventory matches the stylesheet', () => {
  const result = run(exporter, '--check');
  assert.equal(result.status, 0, result.stderr);
});

test('export preserves grouped scopes and raw values; check reports drift without writing', async t => {
  const root = await mkdtemp(join(tmpdir(), 'baft-tokens-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const dir of ['scripts', 'styles', 'docs']) await mkdir(join(root, dir));
  const script = join(root, 'scripts', 'export-design-tokens.mjs');
  const source = join(root, 'styles', 'tokens.css');
  const output = join(root, 'docs', 'design-tokens.json');
  await copyFile(exporter, script);
  const css = `@font-face { font-family: Example; }
    .usage { color: var(--color); }
    /* ignored { --fake: 1; } */
    :root, [data-theme="light"] { --color: #fff; --label: "};/*literal*/;"; }
    [data-palette="jade"]:is(.dark, [data-theme="dark"]) {
      --color: var(--override, rgb(0 1 2 / 0.5))
    }`;
  await writeFile(source, css);
  assert.equal(run(script, '--check').status, 1);
  await assert.rejects(readFile(output), { code: 'ENOENT' });
  assert.equal(run(script).status, 0);
  const generated = await readFile(output, 'utf8');
  assert.deepEqual(JSON.parse(generated), { scopes: [
    { selector: ':root, [data-theme="light"]', tokens: { '--color': '#fff', '--label': '"};/*literal*/;"' } },
    { selector: '[data-palette="jade"]:is(.dark, [data-theme="dark"])', tokens: { '--color': 'var(--override, rgb(0 1 2 / 0.5))' } },
  ] });
  assert.equal(run(script).status, 0);
  assert.equal(await readFile(output, 'utf8'), generated);
  assert.equal(run(script, '--check').status, 0);
  await writeFile(source, css.replace('#fff', '#abc'));
  const drift = run(script, '--check');
  assert.equal(drift.status, 1);
  assert.match(drift.stderr, /stale/);
  assert.equal(await readFile(output, 'utf8'), generated);
  await writeFile(source, '@media print { :root { --ink: black } }');
  assert.notEqual(run(script).status, 0, 'conditional tokens must not leak into global scope');
  assert.equal(await readFile(output, 'utf8'), generated);
});
