import assert from 'node:assert/strict';

export async function assertPagesRevision(base: string) {
  const response = await fetch(`${base}revision.json`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') ?? '', /^application\/json/);
  const {schemaVersion, sourceSha, workflowRun} = await response.json();
  assert.equal(schemaVersion, 1);
  assert.match(sourceSha, /^[0-9a-f]{40}$/);
  const html = await (await fetch(base)).text();
  assert.ok(html.includes(`<meta name="baft-source-sha" content="${sourceSha}"`));
  if (process.env.GITHUB_ACTIONS === 'true') {
    assert.equal(sourceSha, process.env.GITHUB_SHA);
    assert.equal(workflowRun, `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}/attempts/${process.env.GITHUB_RUN_ATTEMPT}`);
  }
}
