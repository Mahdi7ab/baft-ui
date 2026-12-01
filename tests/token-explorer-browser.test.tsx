import assert from 'node:assert/strict';
import test from 'node:test';
import inventory from '../docs/design-tokens.json';
import {browser, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

const allNames = [...new Set(inventory.scopes.flatMap(scope => Object.keys(scope.tokens)))].sort();
const primary = '--ui-primary';
const motion = allNames.filter(name => name.startsWith('--ui-motion-'));

test('token explorer combines family and search, previews scoped values and resets both filters',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    await send('Emulation.setDeviceMetricsOverride', {width: 360, height: 740, deviceScaleFactor: 1, mobile: true});
    await send('Page.navigate', {url: base + '#/docs/tokens'});
    await waitFor('token disclosures', async () => await evaluate(`!!document.querySelector('.ref-token-index summary')`) || undefined);
    const root = `document.querySelector('.ref-token-index')`;
    const family = `${root}.querySelector('select[name="token-family"]')`;
    const search = `document.querySelector('#token-search')`;
    const snapshot = () => evaluate(`({
      names: [...${root}.querySelectorAll('summary code')].map(code => code.textContent.trim()).sort(),
      status: ${root}.querySelector('[role="status"]').innerText
    })`) as Promise<{names: string[]; status: string}>;
    async function expectMatches(expected: string[]) {
      const {names, status} = await snapshot();
      assert.deepEqual(names, expected);
      // Allow localized digits and a count such as “2 of 58” without prescribing the copy.
      const numbers = status.replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))).match(/\d+/g) ?? [];
      assert.ok(numbers.includes(String(expected.length)), `expected count ${expected.length} in ${status}`);
    }
    async function choose(value: string) {
      await evaluate(`(() => { const select = ${family}; select.value = ${JSON.stringify(value)};
        select.dispatchEvent(new Event('change', {bubbles: true})); })()`);
    }

    assert.equal(await evaluate(`${family}?.value`), '', 'a native family select defaults to all tokens');
    const options: string[] = await evaluate(`[...${family}.options].map(option => option.value)`);
    for (const value of ['', 'color', 'motion']) assert.ok(options.includes(value));
    assert.equal(await evaluate(`getComputedStyle(${root}).direction`), 'rtl');
    await expectMatches(allNames);
    assert.deepEqual(await evaluate(`(() => {
      const sample = ${root}.querySelector('.ref-type-specimen');
      sample.style.setProperty('--ui-font-2xl', '31px');
      const title = sample.querySelector('h2.bf-type-title');
      const id = sample.querySelector('bdi[dir="ltr"].bf-type-numeric');
      return [getComputedStyle(title).fontSize, getComputedStyle(id).direction,
        getComputedStyle(id).fontVariantNumeric, sample.scrollWidth <= sample.clientWidth + 1];
    })()`), ['31px', 'ltr', 'tabular-nums', true], 'the live specimen uses scoped roles and fits a narrow RTL page');
    await choose('motion');
    await expectMatches(motion);
    await choose('color');
    const colors = (await snapshot()).names;
    assert.ok(colors.includes(primary) && colors.length < allNames.length && motion.every(name => !colors.includes(name)));
    await evaluate(`${search}.focus()`);
    await send('Input.insertText', {text: 'PRIMARY'});
    await expectMatches(colors.filter(name => name.includes('primary')));

    await evaluate(`[...${root}.querySelectorAll('summary')].find(s => s.querySelector('code')?.textContent === '${primary}').focus()`);
    await pressReferenceKey(send, 'Enter');
    const detail = `${root}.querySelector('details[open]')`;
    // Change the token only inside the disclosure. A global or hard-coded swatch cannot pass.
    await waitFor('live preview in the opened token', async () => await evaluate(`!!${detail}?.querySelector('figure')`) || undefined);
    assert.equal(await evaluate(`(() => {
      const details = ${detail};
      details.style.setProperty('${primary}', 'rgb(12, 34, 56)');
      return [...details.querySelectorAll('figure *')].some(el => {
        const box = el.getBoundingClientRect();
        return el.checkVisibility() && box.width > 0 && box.height > 0 &&
          getComputedStyle(el).backgroundColor === 'rgb(12, 34, 56)';
      });
    })()`), true, 'the painted sample uses the local token value');
    assert.ok(await evaluate(`${root}.scrollWidth <= ${root}.clientWidth`), 'open previews fit the narrow explorer');

    await choose('motion'); // The same search matches colors, but not motion.
    const empty = await snapshot();
    assert.deepEqual(empty.names, []);
    assert.ok(empty.status.trim(), 'the empty intersection is announced');
    await evaluate(`${root}.querySelector('button').focus()`);
    await pressReferenceKey(send, 'Enter');
    assert.deepEqual(await evaluate(`[${family}.value, ${search}.value, document.activeElement === ${search}]`), ['', '', true]);
    await expectMatches(allNames);
  }));
