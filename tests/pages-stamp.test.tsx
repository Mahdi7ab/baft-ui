import assert from 'node:assert/strict';
import {execFileSync, spawnSync} from 'node:child_process';
import {copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test, {type TestContext} from 'node:test';

const initialHtml = '<html><head><title>Baft</title></head><body></body></html>';

function checkout(t: TestContext) {
  const root = mkdtempSync(join(tmpdir(), 'baft-stamp-'));
  t.after(() => rmSync(root, {recursive: true, force: true, maxRetries: 5, retryDelay: 100}));
  const git = (...args: string[]) => execFileSync('git', args, {cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}).trim();
  git('init', '--quiet');
  mkdirSync(join(root, 'scripts'));
  for (const name of ['stamp-pages-build.mjs', 'pages-provenance.mjs']) {
    copyFileSync(new URL(`../scripts/${name}`, import.meta.url), join(root, 'scripts', name));
  }
  writeFileSync(join(root, '.gitignore'), 'dist/\n');
  const source = join(root, 'source.txt');
  writeFileSync(source, 'original\n');
  git('add', '.');
  git('-c', 'user.name=Baft test', '-c', 'user.email=test@example.invalid', '-c', 'commit.gpgsign=false', 'commit', '--quiet', '-m', 'Fixture source');
  const dist = join(root, 'dist', 'demo');
  mkdirSync(dist, {recursive: true});
  const index = join(dist, 'index.html');
  const manifest = join(dist, 'revision.json');
  writeFileSync(index, initialHtml);
  return {root, git, source, index, manifest,
    stamp: () => spawnSync(process.execPath, ['scripts/stamp-pages-build.mjs'], {
      cwd: root, encoding: 'utf8', env: {...process.env, GITHUB_ACTIONS: 'false', GITHUB_SHA: ''},
    })};
}

test('Pages stamping permits ignored build output and writes the checked-out SHA', t => {
  const fixture = checkout(t);
  assert.equal(fixture.git('status', '--porcelain'), '');
  const result = fixture.stamp();
  assert.equal(result.status, 0, result.stderr);
  const sourceSha = fixture.git('rev-parse', 'HEAD');
  assert.deepEqual(JSON.parse(readFileSync(fixture.manifest, 'utf8')), {schemaVersion: 1, sourceSha});
  assert.ok(readFileSync(fixture.index, 'utf8').includes(`name="baft-source-sha" content="${sourceSha}"`));
});

for (const state of ['unstaged', 'staged', 'untracked'] as const) {
  test(`Pages stamping leaves the build untouched with ${state} changes`, t => {
    const fixture = checkout(t);
    if (state === 'untracked') writeFileSync(join(fixture.root, 'new-source.txt'), 'new\n');
    else writeFileSync(fixture.source, 'changed\n');
    if (state === 'staged') fixture.git('add', 'source.txt');
    const result = fixture.stamp();
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, /Pages stamping requires a clean checkout/);
    assert.equal(existsSync(fixture.manifest), false);
    assert.equal(readFileSync(fixture.index, 'utf8'), initialHtml);
  });
}
