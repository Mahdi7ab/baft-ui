import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import test, {type TestContext} from 'node:test';
import {assertPagesRevision, githubPagesRevision, verifyPublishedPages} from '../scripts/pages-provenance.mjs';
import {assertPagesRevision as assertSmokeRevision} from './helpers/pages-revision';

const sourceSha = 'a'.repeat(40);
const otherSha = 'b'.repeat(40);
const github = {
  GITHUB_SHA: sourceSha, GITHUB_SERVER_URL: 'https://github.example/', GITHUB_REPOSITORY: 'owner/baft-ui',
  GITHUB_RUN_ID: '123', GITHUB_RUN_ATTEMPT: '2',
};
const workflowRun = 'https://github.example/owner/baft-ui/actions/runs/123/attempts/2';
const expected = {sourceSha, workflowRun};
const manifest = {schemaVersion: 1, ...expected};
const stale = {...manifest, workflowRun: workflowRun.replace(/2$/, '1')};
const base = 'https://owner.example/baft-ui';
const meta = (sha = sourceSha) => `<meta name="baft-source-sha" content="${sha}" />`;
const head = (content = meta()) => `<!doctype html><html><head>${content}</head><body></body></html>`;
const json = (body: object) => Response.json(body);
const html = (body = head()) => new Response(body, {headers: {'content-type': 'text/html; charset=utf-8'}});

function serve(t: TestContext, responses: Response[]) {
  return t.mock.method(globalThis, 'fetch', async (_url: URL, _options: RequestInit) => {
    const response = responses.shift();
    assert.ok(response, 'Unexpected Pages request');
    return response;
  });
}

test('GitHub Pages provenance identifies the exact run attempt and requires all Actions metadata', () => {
  assert.deepEqual(githubPagesRevision(github), expected);
  assert.throws(() => githubPagesRevision({...github, GITHUB_RUN_ATTEMPT: undefined}), /Missing GitHub Actions provenance/);
  assert.throws(() => githubPagesRevision({...github, GITHUB_SHA: 'abc'}), /Missing GitHub Actions provenance/);
});

test('Pages verifies both files below the deployment mount', async t => {
  const fetch = serve(t, [json(manifest), html()]);
  assert.deepEqual(await assertPagesRevision(base, expected), manifest);
  assert.deepEqual(fetch.mock.calls.map(call => String(call.arguments[0])), [`${base}/revision.json`, `${base}/`]);
});

test('Pages fails closed when the published manifest is missing, malformed, or from the wrong revision', async t => {
  const cases: Array<[string, () => Response, RegExp]> = [
    ['missing', () => new Response(null, {status: 404}), /revision.json returned HTTP 404/],
    ['HTML fallback', () => html(), /revision.json must be served as application\/json/],
    ['invalid JSON', () => new Response('{', {headers: {'content-type': 'application/json'}}), /JSON/],
    ['wrong schema', () => json({...manifest, schemaVersion: 2}), /schemaVersion 1/],
    ['abbreviated SHA', () => json({...manifest, sourceSha: 'abc'}), /full Git SHA/],
    ['different SHA', () => json({...manifest, sourceSha: otherSha}), /Unexpected Pages source SHA/],
    ['earlier attempt of the same SHA', () => json(stale), /Unexpected Pages workflow attempt/],
  ];
  for (const [label, response, error] of cases) {
    await t.test(label, async t => {
      const fetch = serve(t, [response()]);
      await assert.rejects(assertPagesRevision(base, expected), error);
      assert.equal(fetch.mock.callCount(), 1);
    });
  }
});

test('Pages rejects an invalid response or conflicting source markers on the landing page', async t => {
  const cases: Array<[string, () => Response, RegExp]> = [
    ['missing HTML', () => new Response(null, {status: 404}), /returned HTTP 404/],
    ['missing meta', () => html(head('')), /HTML head must carry one matching source SHA/],
    ['stale HTML', () => html(head(meta(otherSha))), /HTML head must carry one matching source SHA/],
    ['duplicate meta', () => html(head(meta() + meta())), /HTML head must carry one matching source SHA/],
    ['commented-out meta', () => html(head(`<!-- ${meta()} -->`)), /HTML head must carry one matching source SHA/],
  ];
  for (const [label, response, error] of cases) {
    await t.test(label, async t => {
      serve(t, [json(manifest), response()]);
      await assert.rejects(assertPagesRevision(base, expected), error);
    });
  }
});

test('published Pages verification retries a stale deployment with a fresh cache key per attempt', async t => {
  const fetch = serve(t, [json(stale), json(manifest), html()]);
  assert.deepEqual(await verifyPublishedPages(base, expected, {attempts: 2, retryDelayMs: 0}), manifest);
  const keys = fetch.mock.calls.map(call => call.arguments[0].searchParams.get('baft-verify'));
  assert.ok(keys.every(Boolean));
  assert.notEqual(keys[0], keys[1]);
  assert.equal(keys[1], keys[2]);
  assert.ok(fetch.mock.calls.every(call => call.arguments[1].redirect === 'error'));
});

test('published Pages verification fails after the final attempt or without an HTTPS deployment URL', async t => {
  const fetch = serve(t, [json(stale), json(stale)]);
  await assert.rejects(verifyPublishedPages(base, expected, {attempts: 2, retryDelayMs: 0}),
    /after 2 attempts: Unexpected Pages workflow attempt/);
  await assert.rejects(verifyPublishedPages('http://owner.example/baft-ui/', expected), /HTTPS Pages deployment URL/);
  assert.equal(fetch.mock.callCount(), 2);
});

test('local Pages smoke checks the current checkout, not just agreement between the served files', async t => {
  const previous = process.env.GITHUB_ACTIONS;
  process.env.GITHUB_ACTIONS = 'false';
  t.after(() => {
    if (previous === undefined) delete process.env.GITHUB_ACTIONS;
    else process.env.GITHUB_ACTIONS = previous;
  });
  const current = execFileSync('git', ['rev-parse', 'HEAD'], {cwd: new URL('../', import.meta.url), encoding: 'utf8'}).trim();
  const old = current === sourceSha ? otherSha : sourceSha;
  const fetch = serve(t, [json({schemaVersion: 1, sourceSha: old}), json({schemaVersion: 1, sourceSha: current}), html(head(meta(current)))]);
  await assert.rejects(assertSmokeRevision(base), /Unexpected Pages source SHA/);
  assert.equal(fetch.mock.callCount(), 1, 'stale manifest must fail before checking the HTML');
  await assertSmokeRevision(base);
  assert.equal(fetch.mock.callCount(), 3);
});

test('CI browser smoke checks the rehearsal producer attempt, not the browser retry attempt', async t => {
  const env = {...github, GITHUB_ACTIONS: 'true', GITHUB_RUN_ATTEMPT: '3', BAFT_PAGES_BUILD_ATTEMPT: '2'};
  const previous = Object.fromEntries(Object.keys(env).map(key => [key, process.env[key]]));
  Object.assign(process.env, env);
  t.after(() => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  const browserAttempt = {...manifest, workflowRun: workflowRun.replace(/2$/, '3')};
  serve(t, [json(browserAttempt), json(manifest), html(), json(manifest), json(browserAttempt), html()]);
  await assert.rejects(assertSmokeRevision(base), /Unexpected Pages workflow attempt/);
  await assertSmokeRevision(base);
  delete process.env.BAFT_PAGES_BUILD_ATTEMPT;
  await assert.rejects(assertSmokeRevision(base), /Unexpected Pages workflow attempt/);
  await assertSmokeRevision(base);
});
