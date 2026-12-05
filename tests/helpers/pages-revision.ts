import {execFileSync} from 'node:child_process';
import {assertPagesRevision as assertRevision, githubPagesRevision} from '../../scripts/pages-provenance.mjs';

const root = new URL('../../', import.meta.url);

export async function assertPagesRevision(base: string) {
  const env = process.env;
  // Rehearsal browser jobs can reuse an artifact from the successful build in a prior attempt.
  const expected = env.GITHUB_ACTIONS === 'true' ? githubPagesRevision({
    ...env, GITHUB_RUN_ATTEMPT: env.BAFT_PAGES_BUILD_ATTEMPT ?? env.GITHUB_RUN_ATTEMPT,
  }) : {
    sourceSha: execFileSync('git', ['rev-parse', 'HEAD'], {cwd: root, encoding: 'utf8'}).trim(),
  };
  await assertRevision(base, expected);
}
