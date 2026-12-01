import assert from 'node:assert/strict';
import test from 'node:test';
import {browser, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('opened token previews inherit live theme and size values without animating or overflowing',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withReferenceBrowser(async ({send, evaluate, base}) => {
    await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 720, deviceScaleFactor: 1, mobile: true});
    await send('Page.navigate', {url: base + '#/docs/tokens'});
    await waitFor('token disclosures', async () => await evaluate(`!!document.querySelector('.ref-token-index summary')`) || undefined);
    assert.equal(await evaluate(`document.querySelector('.ref-token-preview') === null`), true);
    const names = ['--ui-primary', '--ui-control-touch', '--ui-motion-duration-control'];
    await evaluate(`for (const el of document.querySelectorAll('.ref-token-index details')) {
      if (${JSON.stringify(names)}.includes(el.querySelector('summary').textContent.trim())) el.open = true;
    }`);
    await waitFor('three mounted previews', async () => await evaluate(`document.querySelectorAll('.ref-token-preview').length === 3`) || undefined);
    const sample = (kind: string) => `document.querySelector('.ref-token-preview[data-kind="${kind}"] .ref-token-preview-sample')`;
    const scope = `document.querySelector('.ref-token-index')`;
    const color = () => evaluate(`getComputedStyle(${sample('color')}).backgroundColor`);
    await evaluate(`${scope}.dataset.theme = 'light'; ${scope}.dataset.palette = 'jade'`);
    assert.equal(await color(), 'rgb(17, 103, 80)');
    await evaluate(`${scope}.dataset.theme = 'dark'`);
    assert.equal(await color(), 'rgb(114, 215, 176)');
    await evaluate(`${scope}.style.setProperty('--ui-control-touch', '31px')`);
    assert.equal(await evaluate(`${sample('size')}.getBoundingClientRect().height`), 31);
    await evaluate(`${scope}.style.setProperty('--ui-control-touch', '1000px')`);
    assert.ok(await evaluate(`${sample('size')}.getBoundingClientRect().height <= ${sample('size')}.parentElement.clientHeight`));
    const motionWidth = () => evaluate(`${sample('motion')}.getBoundingClientRect().width`);
    const short = await motionWidth();
    await evaluate(`${scope}.style.setProperty('--ui-motion-duration-control', '1s')`);
    assert.ok(await motionWidth() > short);
    assert.equal(await evaluate(`${sample('motion')}.getAnimations().length`), 0);
    assert.ok(await evaluate(`${scope}.scrollWidth <= ${scope}.clientWidth`));
  }));
