import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtemp, mkdir, readFile, readdir, realpath, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join, resolve} from 'node:path';
import test, {type TestContext} from 'node:test';
import {fileURLToPath} from 'node:url';

const installer = fileURLToPath(new URL('../scripts/install-agent-skill.mjs', import.meta.url));
const source = fileURLToPath(new URL('../.agents/skills/baft-ui', import.meta.url));

async function tempFixture(t: TestContext) {
  const temp = await realpath(tmpdir());
  const fixture = await mkdtemp(join(temp, 'baft agent skill '));
  t.after(async () => {
    assert.equal(dirname(await realpath(fixture)), temp);
    await rm(fixture, {recursive: true, force: true});
  });
  return fixture;
}

function run(cwd: string, args: string[], env = process.env) {
  const {status, stdout, stderr, error} = spawnSync(process.execPath, [installer, ...args], {
    cwd, env, encoding: 'utf8', timeout: 10_000,
  });
  if (error) throw error;
  return {status, stdout, stderr};
}

async function files(root: string) {
  const entries = await readdir(root, {recursive: true, withFileTypes: true});
  return entries.filter(entry => entry.isFile()).map(entry => join(entry.parentPath, entry.name).slice(root.length + 1)).sort();
}

async function assertSkillCopied(target: string) {
  const expected = await files(source);
  assert.deepEqual(await files(target), expected);
  for (const path of expected) assert.deepEqual(await readFile(join(target, path)), await readFile(join(source, path)));
  const manifest = await readFile(join(target, 'SKILL.md'), 'utf8');
  const header = manifest.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)?.[1] ?? '';
  assert.match(header, /^name: baft-ui\r?$/m);
  assert.match(header, /^description: \S.{0,1023}\r?$/m);
  const references = [...manifest.matchAll(/\]\((references\/[^)]+)\)/g)].map(([, link]) => resolve(target, link));
  assert.ok(references.length > 0);
  for (const reference of references) assert.ok((await readFile(reference, 'utf8')).trim());
}

test('project installation copies a portable skill from any cwd and refuses to overwrite edits', async t => {
  const fixture = await tempFixture(t);
  const app = join(fixture, 'consumer app');
  await mkdir(app);
  const target = join(app, '.agents', 'skills', 'baft-ui');
  const result = run(fixture, ['--project', 'consumer app']);
  assert.equal(result.status, 0, result.stderr);
  await assertSkillCopied(target);
  assert.deepEqual(await readdir(app), ['.agents']); // no adapter source, packages, or agent config are installed

  const manifest = join(target, 'SKILL.md');
  await writeFile(manifest, 'user edits');
  const repeat = run(fixture, ['--project', app]);
  assert.equal(repeat.status, 1);
  assert.match(repeat.stderr, /Already exists; not overwritten/);
  assert.equal(await readFile(manifest, 'utf8'), 'user edits');
});

test('user and custom-client installs respect the selected destination', async t => {
  const fixture = await tempFixture(t);
  const home = join(fixture, 'fake home');
  const custom = join(fixture, '.claude', 'skills');
  const env = {...process.env, USERPROFILE: home, HOME: home};
  for (const [args, target] of [
    [['--user'], join(home, '.agents', 'skills', 'baft-ui')],
    [['--skills-dir', '.claude/skills'], join(custom, 'baft-ui')],
  ] as const) {
    const result = run(fixture, [...args], env);
    assert.equal(result.status, 0, result.stderr);
    await assertSkillCopied(target);
  }
});

test('missing or ambiguous destination does not install anything', async t => {
  const fixture = await tempFixture(t);
  for (const args of [[], ['--project', '.', '--skills-dir', '.'], ['--project', 'typo']]) {
    assert.equal(run(fixture, args).status, 1);
  }
  assert.deepEqual(await readdir(fixture), []);
});
