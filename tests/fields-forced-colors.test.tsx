import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftChip, BaftLookup} from '../react/fields';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('fields retain visible boundaries, keyboard focus, and disabled ink in forced colors',
  {skip: !browser && 'Set CHROME_BIN to run'}, async t => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-fields-colors-'));
    try {
      const page = pathToFileURL(join(dir, 'index.html'));
      const styles = ['tokens', 'fields'].map(name =>
        `<link rel="stylesheet" href="${new URL(`../styles/${name}.css`, import.meta.url).href}">`).join('');
      const lookup = {options: [{key: 1, label: 'One'}], value: null, onChange: () => {}, onBrowse: () => {}};
      const fixture = renderToStaticMarkup(<main>
        <BaftChip text="Filled" onRemove={() => {}}/>
        <BaftChip text="Outlined" appearance="outlined"/>
        <BaftLookup {...lookup} label="Enabled lookup"/>
        <BaftLookup {...lookup} label="Disabled lookup" disabled/>
      </main>);
      await writeFile(page, `<!doctype html><meta charset="utf-8">${styles}${fixture}`);
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Emulation.setEmulatedMedia', {media: 'screen', features: [{name: 'forced-colors', value: 'active'}]});
        await send('Page.navigate', {url: page.href});
        await waitFor('field fixture and styles', async () => await evaluate(`
          document.readyState === 'complete' && document.querySelector('.bf-chip button') !== null
        `) || undefined);
        assert.equal(await evaluate(`matchMedia('(forced-colors: active)').matches`), true);

        // Read the active palette without letting Chromium substitute the probe's text color.
        const palette = await evaluate(`(() => {
          const probe = document.createElement('span');
          probe.style.forcedColorAdjust = 'none';
          document.body.append(probe);
          const colors = Object.fromEntries(['CanvasText', 'GrayText', 'Highlight'].map(keyword => {
            probe.style.color = keyword;
            return [keyword, getComputedStyle(probe).color];
          }));
          probe.remove();
          return colors;
        })()`);

        await t.test('filled and outlined chips have a visible system border', async () => {
          for (const appearance of ['filled', 'outlined']) {
            const sides = await evaluate(`(() => {
              const css = getComputedStyle(document.querySelector('.bf-chip[data-appearance="${appearance}"]'));
              return ['Top', 'Right', 'Bottom', 'Left'].map(side => [
                css['border' + side + 'Style'], parseFloat(css['border' + side + 'Width']), css['border' + side + 'Color'],
              ]);
            })()`);
            for (const [style, width, color] of sides) {
              assert.equal(style, 'solid', appearance);
              assert.ok(width > 0, `${appearance} chip border must have a positive width`);
              assert.equal(color, palette.CanvasText, appearance);
            }
          }
        });

        await t.test('Tab gives the chip button and lookup input a dashed Highlight outline', async () => {
          for (const selector of ['.bf-chip button', '.bf-option-field:not([disabled]) input[type="search"]']) {
            await pressReferenceKey(send, 'Tab');
            const focus = await evaluate(`(() => {
              const el = document.querySelector(${JSON.stringify(selector)});
              const css = getComputedStyle(el);
              return {focused: el === document.activeElement, focusVisible: el.matches(':focus-visible'),
                style: css.outlineStyle, color: css.outlineColor, width: parseFloat(css.outlineWidth)};
            })()`);
            assert.equal(focus.focused, true, selector);
            assert.equal(focus.focusVisible, true, selector);
            assert.equal(focus.style, 'dashed', selector);
            assert.equal(focus.color, palette.Highlight, selector);
            assert.ok(focus.width > 0, `${selector} outline must have a positive width`);
          }
        });

        await t.test('disabled lookup input, select, and button use full opacity and GrayText', async () => {
          for (const tag of ['input', 'select', 'button']) {
            const disabled = await evaluate(`(() => {
              const el = document.querySelector('.bf-option-field[disabled] ${tag}');
              const css = getComputedStyle(el);
              return {disabled: el.matches(':disabled'), opacity: css.opacity, color: css.color, border: css.borderTopColor};
            })()`);
            assert.deepEqual(disabled, {disabled: true, opacity: '1', color: palette.GrayText, border: palette.GrayText}, tag);
          }
        });
      });
    } finally {
      await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
    }
  });
