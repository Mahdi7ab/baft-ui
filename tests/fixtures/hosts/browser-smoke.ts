import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {preview} from 'vite';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from '../../helpers/reference-browser';

const args = process.argv.slice(2);
const expectedNames = new Set(['React', 'Angular', 'Vue']);
assert.equal(args.length, expectedNames.size * 2, 'Expected three name/root pairs: React, Angular and Vue');
const hosts = new Map<string, string>();
for (let index = 0; index < args.length; index += 2) {
  const [name, root] = args.slice(index, index + 2);
  assert.ok(expectedNames.has(name), `Unexpected host name: ${name}`);
  assert.ok(!hosts.has(name), `Duplicate host name: ${name}`);
  assert.ok(root.trim(), `Expected a nonempty root for ${name}`);
  hosts.set(name, root);
}

if (!browser) {
  console.log('Host browser smoke not run: Chrome not found. Set BAFT_REQUIRE_BROWSER=1 and CHROME_BIN to require it.');
} else {
  for (const [name, root] of hosts) {
    const server = await preview({configFile: false, logLevel: 'silent', base: '/host-smoke/',
      build: {outDir: resolve(root, 'dist')}, preview: {host: '127.0.0.1', port: 0}});
    try {
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Page.navigate', {url: server.resolvedUrls!.local[0]});
        const submit = 'form button[type=submit]';
        await waitFor(`${name} CRUD form in the production build`, async () =>
          await evaluate(`Boolean(document.querySelector('${submit}'))`) || undefined);
        assert.equal(await evaluate(`getComputedStyle(document.querySelector('form.baft-crud .baft-crud-fields')).display`), 'grid',
          `${name} CRUD field grid styles must apply`);
        assert.equal(await evaluate(`getComputedStyle(document.querySelector('form.baft-crud footer')).display`), 'flex',
          `${name} CRUD action layout styles must apply`);
        await evaluate(`document.querySelector('${submit}').click()`);
        await waitFor(`${name} required-field errors`, async () =>
          await evaluate(`document.querySelectorAll('form [aria-invalid="true"]').length === 2`) || undefined);
        assert.equal(await evaluate(`document.querySelector('main > [role=status]').textContent.trim()`), '');

        // Dispatch real text input so framework event handlers update the host's controlled values.
        for (const [input, text] of [[0, 'SMOKE-42'], [1, '12']] as const) {
          await evaluate(`document.querySelectorAll('form input')[${input}].focus()`);
          await send('Input.insertText', {text});
        }
        await evaluate(`document.querySelector('${submit}').click()`);
        await waitFor(`${name} host to render submitted values`, async () =>
          await evaluate(`document.querySelector('main > [role=status]').textContent.trim() === 'Saved order SMOKE-42 (quantity: 12)'`) || undefined);
        assert.equal(await evaluate(`document.querySelectorAll('form [aria-invalid="true"]').length`), 0);

        const section = '[data-host-confirmation]';
        const opener = `${section} > button`;
        const status = `${section} > [role=status]`;
        const dialog = `${section} dialog:modal`;
        const action = `${dialog} footer button`;
        const focused = (selector: string) => evaluate(`document.activeElement?.matches(${JSON.stringify(selector)})`);
        assert.equal(await evaluate(`document.querySelector('${status}').textContent.trim()`), '');
        await evaluate(`document.querySelector('${opener}').focus()`);
        for (const [decision, result] of [['Escape', 'Draft kept.'], ['Enter', 'Draft deleted.']] as const) {
          await pressReferenceKey(send, 'Enter');
          await waitFor(`${name} to focus Cancel`, async () => await focused(`${action}:first-child`) || undefined);
          const {nodes} = await send('Accessibility.getFullAXTree');
          const modal = nodes.find((node: {ignored: boolean; role?: {value: string}; name?: {value: string}}) =>
            !node.ignored && node.role?.value === 'dialog' && node.name?.value === 'Delete order draft');
          assert.equal(modal?.description?.value, 'Delete draft SMOKE-42?', `${name}: accessible dialog description`);
          assert.equal(await evaluate(`getComputedStyle(document.querySelector('${dialog} footer')).display`), 'flex',
            `${name}: dialog stylesheet must apply`);
          if (decision === 'Enter') {
            await pressReferenceKey(send, 'Tab');
            assert.ok(await focused(`${action}:last-child`), `${name}: Tab reaches Delete`);
          }
          await pressReferenceKey(send, decision);
          await waitFor(`${name} to dismiss the dialog and report "${result}"`, async () =>
            await evaluate(`!document.querySelector('${dialog}') &&
              document.querySelector('${status}').textContent.trim() === ${JSON.stringify(result)}`) &&
            await focused(opener) || undefined);
        }
      });
      console.log(`${name} production browser smoke passed (invalid → valid save; Escape → confirm dialog).`);
    } finally {
      await new Promise<void>((done, reject) => server.httpServer.close(error => error ? reject(error) : done()));
    }
  }
}
