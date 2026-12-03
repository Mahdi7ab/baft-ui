import {execFileSync} from 'node:child_process';
import {readFile, writeFile} from 'node:fs/promises';
import {githubPagesRevision} from './pages-provenance.mjs';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/demo/', root);
const sha = execFileSync('git', ['rev-parse', 'HEAD'], {cwd: root, encoding: 'utf8'}).trim();
const {GITHUB_SHA, GITHUB_ACTIONS} = process.env;
if (!/^[0-9a-f]{40}$/.test(sha) || (GITHUB_SHA && sha !== GITHUB_SHA)) {
  throw Error('Pages build source must match the checked-out Git revision and GITHUB_SHA');
}
const manifest = {schemaVersion: 1, ...(GITHUB_ACTIONS === 'true' ? githubPagesRevision() : {sourceSha: sha})};
const index = await readFile(new URL('index.html', dist), 'utf8');
if (!index.includes('</head>') || index.includes('name="baft-source-sha"')) {
  throw Error('Expected fresh dist/demo/index.html; run npm run build before stamping');
}
await writeFile(new URL('revision.json', dist), JSON.stringify(manifest, null, 2) + '\n');
await writeFile(new URL('index.html', dist), index.replace('</head>', `  <meta name="baft-source-sha" content="${sha}" />\n  </head>`));
console.log(`Stamped Pages artifact from ${sha}${manifest.workflowRun ? ` (${manifest.workflowRun})` : ''}`);
