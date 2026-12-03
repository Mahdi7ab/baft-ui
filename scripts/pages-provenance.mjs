import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';

const gitSha = /^[0-9a-f]{40}$/;

export function githubPagesRevision(env = process.env) {
  const {GITHUB_SHA, GITHUB_RUN_ID, GITHUB_RUN_ATTEMPT, GITHUB_REPOSITORY, GITHUB_SERVER_URL} = env;
  if (!gitSha.test(GITHUB_SHA ?? '') || !GITHUB_REPOSITORY || !GITHUB_SERVER_URL ||
    !/^\d+$/.test(GITHUB_RUN_ID ?? '') || !/^\d+$/.test(GITHUB_RUN_ATTEMPT ?? '')) {
    throw Error('Missing GitHub Actions provenance for Pages');
  }
  const server = new URL(GITHUB_SERVER_URL);
  return {
    sourceSha: GITHUB_SHA,
    workflowRun: new URL(`/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}/attempts/${GITHUB_RUN_ATTEMPT}`, server).href,
  };
}

export async function assertPagesRevision(base, expected = {}, {signal = AbortSignal.timeout(10_000), cacheKey} = {}) {
  const page = new URL(base);
  if (!page.pathname.endsWith('/')) page.pathname += '/';
  const request = async (path, mediaType) => {
    const url = new URL(path, page);
    if (cacheKey !== undefined) url.searchParams.set('baft-verify', cacheKey);
    const response = await fetch(url, {signal, redirect: 'error', cache: 'no-store'});
    const label = url.pathname;
    assert.equal(response.status, 200, `${label} returned HTTP ${response.status}`);
    const type = response.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase();
    assert.equal(type, mediaType, `${label} must be served as ${mediaType}`);
    return response;
  };
  const manifest = await (await request('revision.json', 'application/json')).json();
  assert.equal(manifest?.schemaVersion, 1, 'Expected Pages revision schemaVersion 1');
  const {sourceSha, workflowRun} = manifest;
  assert.match(sourceSha ?? '', gitSha, 'Expected a full Git SHA in revision.json');
  if (expected.sourceSha !== undefined) assert.equal(sourceSha, expected.sourceSha, 'Unexpected Pages source SHA');
  if (expected.workflowRun !== undefined) assert.equal(workflowRun, expected.workflowRun, 'Unexpected Pages workflow attempt');

  const html = await (await request('', 'text/html')).text();
  const head = html.replace(/<!--[\s\S]*?-->/g, '').match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
  const markers = [...head.matchAll(/<meta\s+name="baft-source-sha"\s+content="([^"]*)"\s*\/?>/gi)];
  assert.deepEqual(markers.map(marker => marker[1]), [sourceSha], 'Pages HTML head must carry one matching source SHA');
  return manifest;
}

export async function verifyPublishedPages(base, expected, {attempts = 12, retryDelayMs = 5_000} = {}) {
  const url = new URL(base);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw Error('Expected the HTTPS Pages deployment URL without credentials, query, or fragment');
  }
  let cause;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const cacheKey = `${expected.sourceSha}-${Date.now()}-${attempt}`;
      return await assertPagesRevision(url, expected, {cacheKey});
    } catch (error) {
      cause = error;
      if (attempt < attempts) await delay(retryDelayMs);
    }
  }
  throw Error(`Could not verify published Pages at ${url.href} after ${attempts} attempts: ${cause?.message}`, {cause});
}
