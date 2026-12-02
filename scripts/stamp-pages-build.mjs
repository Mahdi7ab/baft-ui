import {execFileSync} from 'node:child_process';
import {readFile, writeFile} from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/demo/', root);
const sha = execFileSync('git', ['rev-parse', 'HEAD'], {cwd: root, encoding: 'utf8'}).trim();
const {GITHUB_SHA, GITHUB_RUN_ID, GITHUB_RUN_ATTEMPT, GITHUB_REPOSITORY, GITHUB_SERVER_URL} = process.env;
if (!/^[0-9a-f]{40}$/.test(sha) || (GITHUB_SHA && sha !== GITHUB_SHA)) {
  throw Error('Pages build source must match the checked-out Git revision and GITHUB_SHA');
}
const manifest = {schemaVersion: 1, sourceSha: sha};
if (process.env.GITHUB_ACTIONS === 'true') {
  if (!GITHUB_SHA || !GITHUB_REPOSITORY || !GITHUB_SERVER_URL || !/^\d+$/.test(GITHUB_RUN_ID ?? '') || !/^\d+$/.test(GITHUB_RUN_ATTEMPT ?? '')) {
    throw Error('Missing GitHub Actions provenance for Pages');
  }
  manifest.workflowRun = new URL(`${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}/attempts/${GITHUB_RUN_ATTEMPT}`, `${GITHUB_SERVER_URL}/`).href;
}
const index = await readFile(new URL('index.html', dist), 'utf8');
if (!index.includes('</head>') || index.includes('name="baft-source-sha"')) {
  throw Error('Expected fresh dist/demo/index.html; run npm run build before stamping');
}
await writeFile(new URL('revision.json', dist), JSON.stringify(manifest, null, 2) + '\n');
await writeFile(new URL('index.html', dist), index.replace('</head>', `  <meta name="baft-source-sha" content="${sha}" />\n  </head>`));
console.log(`Stamped Pages artifact from ${sha}${manifest.workflowRun ? ` (${manifest.workflowRun})` : ''}`);
