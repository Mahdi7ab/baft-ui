import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftAccordion} from '../react/accordion';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('accordion preserves an open marker, keyboard focus, and native toggling in forced colors',
  {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-accordion-colors-'));
    try {
      const page = pathToFileURL(join(dir, 'index.html'));
      const styles = ['tokens', 'accordion'].map(name =>
        `<link rel="stylesheet" href="${new URL(`../styles/${name}.css`, import.meta.url).href}">`).join('');
      // Static markup keeps the browser solely responsible for disclosure activation and grouping.
      const fixture = renderToStaticMarkup(<BaftAccordion defaultOpenIds={['shipping']} items={[
        {id: 'shipping', label: 'ارسال', content: 'پیگیری مرسوله'},
        {id: 'payment', label: 'پرداخت', content: 'رسید پرداخت'},
      ]}/>);
      await writeFile(page, `<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8">${styles}${fixture}</html>`);

      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Emulation.setEmulatedMedia', {media: 'screen', features: [{name: 'forced-colors', value: 'active'}]});
        await send('Page.navigate', {url: page.href});
        await waitFor('accordion fixture and styles', async () => await evaluate(`
          document.readyState === 'complete' && document.querySelectorAll('details > summary').length === 2
        `) || undefined);
        assert.equal(await evaluate(`matchMedia('(forced-colors: active)').matches`), true);

        const palette = await evaluate(`(() => {
          const probe = document.createElement('span');
          probe.style.forcedColorAdjust = 'none';
          document.body.append(probe);
          const colors = Object.fromEntries(['CanvasText', 'Highlight'].map(keyword => {
            probe.style.color = keyword;
            return [keyword, getComputedStyle(probe).color];
          }));
          probe.remove();
          return colors;
        })()`);
        const read = (): Promise<Array<{open: boolean; markerVisible: boolean; markerColor: string; focused: boolean;
          outlineStyle: string; outlineColor: string; outlineWidth: number}>> => evaluate(`Array.from(document.querySelectorAll('details > summary'), summary => {
          const marker = getComputedStyle(summary, '::before');
          const focus = getComputedStyle(summary);
          return {
            open: summary.parentElement.open,
            markerVisible: marker.content !== 'none' && marker.content !== 'normal' &&
              marker.borderInlineStartStyle === 'solid' && parseFloat(marker.borderInlineStartWidth) > 0,
            markerColor: marker.borderInlineStartColor,
            focused: summary === document.activeElement && summary.matches(':focus-visible'),
            outlineStyle: focus.outlineStyle,
            outlineColor: focus.outlineColor,
            outlineWidth: parseFloat(focus.outlineWidth),
          };
        })`);
        async function expectOpen(index: number) {
          const states = await read();
          assert.deepEqual(states.map(state => state.open), [index === 0, index === 1]);
          assert.deepEqual(states.map(state => state.markerVisible), [index === 0, index === 1]);
          if (index >= 0) assert.equal(states[index].markerColor, palette.CanvasText);
        }
        async function expectFocus(index: number) {
          const state = (await read())[index];
          assert.equal(state.focused, true);
          assert.equal(state.outlineStyle, 'solid');
          assert.equal(state.outlineColor, palette.Highlight);
          assert.ok(state.outlineWidth > 0, 'keyboard focus must have a visible outline');
        }

        await expectOpen(0);
        await pressReferenceKey(send, 'Tab');
        await expectFocus(0);
        await pressReferenceKey(send, 'Tab');
        await expectFocus(1);
        await pressReferenceKey(send, 'Enter');
        await expectOpen(1);
        await expectFocus(1);
        await pressReferenceKey(send, ' ');
        await expectOpen(-1);
      });
    } finally {
      await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
    }
  });
