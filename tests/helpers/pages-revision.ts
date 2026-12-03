import {assertPagesRevision as assertRevision, githubPagesRevision} from '../../scripts/pages-provenance.mjs';

export async function assertPagesRevision(base: string) {
  await assertRevision(base, process.env.GITHUB_ACTIONS === 'true' ? githubPagesRevision() : undefined);
}
