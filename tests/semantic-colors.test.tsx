import assert from 'node:assert/strict';
import test from 'node:test';
import {browser, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('the getting-started color recipes resolve to the documented token pairs in each appearance',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    await send('Page.navigate', {url: base + '#/get-started'});
    await waitFor('semantic color samples', async () => await evaluate(`document.querySelectorAll('.ref-token-pairs dt').length === 5`) || undefined);
    for (const [width, direction] of [[360, 'rtl'], [1024, 'ltr']] as const) {
      await send('Emulation.setDeviceMetricsOverride', {width, height: 800, deviceScaleFactor: 1, mobile: false});
      for (const theme of ['dark', 'light']) for (const palette of ['blue', 'jade', 'plum', 'clay']) {
        const checks = await evaluate(`(() => {
          const list = document.querySelector('.ref-token-pairs');
          list.dataset.theme = '${theme}'; list.dataset.palette = '${palette}'; list.dir = '${direction}';
          return Array.from(list.children, row => {
            const chip = getComputedStyle(row.querySelector('dt span'));
            const [ink, surface] = Array.from(row.querySelectorAll('code'), code => chip.getPropertyValue(code.textContent).trim());
            const probe = document.createElement('span'); row.append(probe);
            probe.style.color = ink; probe.style.backgroundColor = surface;
            const resolved = getComputedStyle(probe);
            const ok = ink && surface && chip.color === resolved.color && chip.backgroundColor === resolved.backgroundColor;
            probe.remove(); return Boolean(ok) && row.scrollWidth <= row.clientWidth + 1;
          });
        })()`);
        assert.deepEqual(checks, Array(5).fill(true), `${width}px ${direction} ${palette} ${theme}`);
      }
    }
  }));
