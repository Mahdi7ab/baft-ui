import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftDatePicker} from '../react/calendar';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('calendar distinguishes keyboard focus from invalid and disabled states in forced colors',
  {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-calendar-colors-'));
    try {
      const page = pathToFileURL(join(dir, 'index.html'));
      const styles = ['tokens', 'calendar'].map(name =>
        `<link rel="stylesheet" href="${new URL(`../styles/${name}.css`, import.meta.url).href}">`).join('');
      const fixture = renderToStaticMarkup(<main>
        <BaftDatePicker firstControlId="invalid-date" error="Choose a date"/>
        <BaftDatePicker firstControlId="valid-date" defaultValue="2025-03-20"/>
        <section id="disabled-picker"><BaftDatePicker disabled/></section>
      </main>);
      await writeFile(page, `<!doctype html><meta charset="utf-8">${styles}${fixture}`);

      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Emulation.setEmulatedMedia', {media: 'screen', features: [{name: 'forced-colors', value: 'active'}]});
        await send('Page.navigate', {url: page.href});
        await waitFor('calendar fixture and styles', async () => await evaluate(`
          document.readyState === 'complete' && document.querySelector('#invalid-date') !== null
        `) || undefined);
        assert.equal(await evaluate(`matchMedia('(forced-colors: active)').matches`), true);

        // Resolve system colors against Chromium's active palette, not fixed RGB values.
        const palette = await evaluate(`(() => {
          const probe = document.createElement('span');
          probe.style.forcedColorAdjust = 'none';
          document.body.append(probe);
          const colors = Object.fromEntries(['Highlight', 'GrayText'].map(keyword => {
            probe.style.color = keyword;
            return [keyword, getComputedStyle(probe).color];
          }));
          probe.remove();
          return colors;
        })()`);

        await pressReferenceKey(send, 'Tab');
        const invalid = await evaluate(`(() => {
          const el = document.getElementById('invalid-date');
          const css = getComputedStyle(el);
          return {focused: el === document.activeElement, focusVisible: el.matches(':focus-visible'),
            invalid: el.getAttribute('aria-invalid'), outline: css.outlineStyle, color: css.outlineColor,
            outlineWidth: parseFloat(css.outlineWidth), border: css.borderTopStyle,
            borderWidth: parseFloat(css.borderTopWidth)};
        })()`);
        assert.equal(invalid.focused, true);
        assert.equal(invalid.focusVisible, true);
        assert.equal(invalid.invalid, 'true');
        assert.equal(invalid.outline, 'solid');
        assert.equal(invalid.color, palette.Highlight);
        assert.ok(invalid.outlineWidth > 0, 'focus outline must remain visible');
        assert.equal(invalid.border, 'dashed');
        assert.ok(invalid.borderWidth > 0, 'invalid border must remain visible while focused');
        assert.equal(await evaluate(`getComputedStyle(document.getElementById('valid-date')).borderTopStyle`), 'solid');

        const disabled = await evaluate(`Array.from(document.querySelectorAll('#disabled-picker select'), el => {
          const css = getComputedStyle(el);
          return {disabled: el.matches(':disabled'), color: css.color, opacity: css.opacity};
        })`);
        assert.equal(disabled.length, 3, 'expected disabled year, month, and day selects');
        for (const select of disabled) {
          assert.deepEqual(select, {disabled: true, color: palette.GrayText, opacity: '1'});
        }
      });
    } finally {
      await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
    }
  });
