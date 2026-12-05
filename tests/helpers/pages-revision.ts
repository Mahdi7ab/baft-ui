import {execFileSync} from 'node:child_process';
import {assertPagesRevision as assertRevision, githubPagesRevision} from '../../scripts/pages-provenance.mjs';

const root = new URL('../../', import.meta.url);

export async function assertPagesRevision(base: string) {
  const expected = process.env.GITHUB_ACTIONS === 'true' ? githubPagesRevision() : {
    sourceSha: execFileSync('git', ['rev-parse', 'HEAD'], {cwd: root, encoding: 'utf8'}).trim(),
  };
  await assertRevision(base, expected);
}
