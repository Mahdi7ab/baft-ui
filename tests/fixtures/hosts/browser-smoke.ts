import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {preview} from 'vite';
import {browser, waitFor, withChromiumBrowser} from '../../helpers/reference-browser';

const roots = process.argv.slice(2);
assert.equal(roots.length, 2, 'Expected the staged React and Angular host roots');

if (!browser) {
  console.log('Host browser smoke not run: Chrome not found. Set BAFT_REQUIRE_BROWSER=1 and CHROME_BIN to require it.');
} else {
  for (const [index, root] of roots.entries()) {
    const name = ['React', 'Angular'][index];
    const server = await preview({configFile: false, logLevel: 'silent', base: '/host-smoke/',
      build: {outDir: resolve(root, 'dist')}, preview: {host: '127.0.0.1', port: 0}});
    try {
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Page.navigate', {url: server.resolvedUrls!.local[0]});
        const submit = 'form button[type=submit]';
        await waitFor(`${name} CRUD form in the production build`, async () =>
          await evaluate(`Boolean(document.querySelector('${submit}'))`) || undefined);
        assert.equal(await evaluate(`getComputedStyle(document.querySelector('fieldset')).display`), 'grid',
          `${name} CRUD stylesheet must apply`);
        await evaluate(`document.querySelector('${submit}').click()`);
        await waitFor(`${name} required-field errors`, async () =>
          await evaluate(`document.querySelectorAll('form [aria-invalid="true"]').length === 2`) || undefined);
        assert.equal(await evaluate(`document.querySelector('[role=status]').textContent.trim()`), '');

        // Dispatch real text input so framework event handlers update the host's controlled values.
        for (const [input, text] of [[0, 'SMOKE-42'], [1, '12']] as const) {
          await evaluate(`document.querySelectorAll('form input')[${input}].focus()`);
          await send('Input.insertText', {text});
        }
        await evaluate(`document.querySelector('${submit}').click()`);
        await waitFor(`${name} host to render submitted values`, async () =>
          await evaluate(`document.querySelector('[role=status]').textContent.trim() === 'Saved order SMOKE-42 (quantity: 12)'`) || undefined);
        assert.equal(await evaluate(`document.querySelectorAll('form [aria-invalid="true"]').length`), 0);
      });
      console.log(`${name} production browser smoke passed (invalid → valid save).`);
    } finally {
      await new Promise<void>((done, reject) => server.httpServer.close(error => error ? reject(error) : done()));
    }
  }
}
