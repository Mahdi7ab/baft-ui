import {githubPagesRevision, verifyPublishedPages} from './pages-provenance.mjs';

const expected = githubPagesRevision();
const {sourceSha, workflowRun} = await verifyPublishedPages(process.env.BAFT_PAGES_URL, expected);
console.log(`Verified published Pages at ${process.env.BAFT_PAGES_URL} for ${sourceSha} (${workflowRun})`);
