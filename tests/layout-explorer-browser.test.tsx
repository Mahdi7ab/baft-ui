import assert from 'node:assert/strict';
import test from 'node:test';
import {browser, waitFor, withReferenceBrowser} from './helpers/reference-browser';

const patterns = ['stack', 'cluster', 'auto-grid', 'sidebar-layout'] as const;
const directions = ['ltr', 'rtl'] as const;

test('layout explorer updates the live pattern and reusable HTML without changing page direction',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 720, deviceScaleFactor: 1, mobile: true});
    await send('Page.navigate', {url: base + '#/docs/layout'});
    const select = (name: string) => `document.querySelector('main select[name="layout-${name}"]')`;
    await waitFor('layout explorer controls', async () =>
      await evaluate(`!!${select('pattern')} && !!${select('direction')}`) || undefined);

    async function choose(name: 'pattern' | 'direction', value: string) {
      await evaluate(`(() => { const el = ${select(name)};
        el.value = ${JSON.stringify(value)}; el.dispatchEvent(new Event('change', {bubbles: true})); })()`);
    }
    for (const [name, values] of [['pattern', patterns], ['direction', directions]] as const) {
      const available: string[] = await evaluate(`[...${select(name)}.options].map(option => option.value)`);
      for (const value of values) assert.ok(available.includes(value), `missing ${name} option ${value}`);
    }

    for (const pattern of patterns) {
      await choose('pattern', pattern);
      for (const direction of directions) {
        await choose('direction', direction);
        const result = await evaluate(`(() => {
          const main = document.querySelector('main');
          const visible = el => el.checkVisibility() && el.getBoundingClientRect().width > 0;
          const selector = '.bf-${pattern}';
          const sample = main.querySelector('figure ' + selector);
          const source = main.querySelector('textarea[readonly]');
          // Compare the displayed HTML with the preview, not with a second copy of its Persian text.
          const template = document.createElement('template');
          if (source && visible(source)) template.innerHTML = source.value;
          const layout = template.content.querySelector(selector);
          const items = el => [...el.children].map(child => child.textContent.trim());
          const snippetMatches = !!layout && !!sample && layout.closest('[dir]')?.dir === '${direction}' &&
            layout.children.length >= 2 && JSON.stringify(items(layout)) === JSON.stringify(items(sample));
          return {
            display: sample && visible(sample) && getComputedStyle(sample).display,
            sampleDirection: sample && getComputedStyle(sample).direction,
            snippetMatches,
            pageDirection: getComputedStyle(main).direction,
            sampleFits: !!sample && sample.scrollWidth <= sample.clientWidth + 1,
            pageFits: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1
          };
        })()`);
        assert.deepEqual(result, {display: pattern === 'auto-grid' ? 'grid' : 'flex', snippetMatches: true, sampleDirection: direction,
          pageDirection: 'rtl', sampleFits: true, pageFits: true}, `${pattern} / ${direction} at 320px`);
      }
    }
  }));
