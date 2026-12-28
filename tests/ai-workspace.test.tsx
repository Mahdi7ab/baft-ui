import assert from 'node:assert/strict';
import test from 'node:test';
import {baftActSchema, baftQuerySchema} from '../ai/schema';
import {baftAgentTools} from '../ai/tools';
import {createBaftActions, defineBaftAction} from '../ai/actions';
import {baftHostTools} from '../ai/host-tools';
import {z} from 'zod';
import {browser, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('agent tools validate bounded actions and expose no server execution', () => {
  assert.equal(baftActSchema.safeParse({steps: []}).success, false);
  assert.equal(baftActSchema.safeParse({steps: [{ref: 'Name', action: 'setValue', args: ['Atlas']}]}).success, true);
  assert.equal(baftQuerySchema.safeParse({from: -1}).success, false);
  const tools = baftAgentTools();
  assert.deepEqual(Object.keys(tools), ['snapshot', 'query', 'act']);
  for (const tool of Object.values(tools)) assert.equal(tool.execute, undefined);
});

test('host actions validate and authorize before mutating state', async () => {
  let page = 0;
  const actions = createBaftActions({
    setPage: defineBaftAction({
      description: 'Change the grid page',
      inputSchema: z.object({page: z.number().int().nonnegative()}),
      execute: input => { page = input.page; return page; },
    }),
  }, name => name === 'setPage');
  assert.deepEqual(await actions.run('missing', {}), {ok: false, error: 'Unknown action'});
  assert.deepEqual(await actions.run('setPage', {page: -1}), {ok: false, error: 'Invalid input'});
  assert.equal(page, 0);
  assert.deepEqual(await actions.run('setPage', {page: 2}), {ok: true, output: 2});
  assert.equal(page, 2);
  assert.equal(baftHostTools(actions).setPage.execute, undefined);
  const denied = createBaftActions(actions.definitions, () => false);
  assert.deepEqual(await denied.run('setPage', {page: 3}), {ok: false, error: 'Permission denied'});
  assert.equal(page, 2);
});

test('the agent changes the same controls shown to the user', {skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000},
  () => withReferenceBrowser(async ({base, send, evaluate}) => {
    await send('Page.navigate', {url: base + '#/ai-studio'});
    await waitFor('AI workspace', async () => await evaluate(`!!document.querySelector('.bf-ai-workspace input[aria-label="Project name"]')`) || undefined);
    await evaluate(`Array.from(document.querySelectorAll('.bf-ai-workspace button')).find(b => b.textContent.includes('نمونه')).click()`);
    await waitFor('scripted action result', async () => await evaluate(`document.querySelector('[data-agent-hidden] [role="status"]').textContent.length > 0`) || undefined);
    assert.equal(await evaluate(`document.querySelector('input[aria-label="Project name"]').value`), 'Atlas');
    assert.equal(await evaluate(`document.querySelector('[aria-label="Visibility"]').textContent.trim()`), 'Private');
    assert.equal(await evaluate(`document.querySelector('[aria-label="Weekly digest"]').getAttribute('aria-checked')`), 'true');
  }));
