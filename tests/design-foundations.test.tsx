import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import * as Vue from '../vue/forms';
import {Input, Textarea, Select} from '../react/primitives';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {palettes} from '../examples/palettes';
import {BaftLookup} from '../react/fields';
import {browser, waitFor, withChromiumBrowser} from './helpers/reference-browser';

const sheet = (name: string) => readFileSync(new URL(`../styles/${name}.css`, import.meta.url), 'utf8');
const field = renderToStaticMarkup(<BaftLookup label="انتخاب مشتری" options={[]} value={null} onChange={() => {}} onBrowse={() => {}}/>);
const faces = ['--ui-page', '--ui-surface', '--ui-surface-muted'];

function luminance(rgb: string) {
  const [r, g, b] = rgb.match(/\d+/g)!.map(Number).map(n => n / 255)
    .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

test('option controls have distinct, themeable edges without strengthening the surrounding fieldset',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withChromiumBrowser(async ({evaluate}) => {
    const html = `<style>${sheet('tokens')}</style><style>${sheet('fields')}</style>${field}`;
    await evaluate(`document.body.innerHTML = ${JSON.stringify(html)}`);
    for (const dir of ['rtl', 'ltr']) for (const theme of ['light', 'dark']) for (const palette of Object.keys(palettes)) {
      const {edges, groupEdge, backgrounds} = await evaluate(`(() => {
        const scope = document.body;
        Object.assign(scope.dataset, ${JSON.stringify({theme, palette})});
        scope.dir = '${dir}';
        const edges = [...scope.querySelectorAll('input,select,button')].map(el => getComputedStyle(el).borderInlineStartColor);
        const backgrounds = ${JSON.stringify(faces)}.map(token => {
          scope.style.backgroundColor = 'var(' + token + ')';
          return getComputedStyle(scope).backgroundColor;
        });
        return {edges, groupEdge: getComputedStyle(scope.querySelector('fieldset')).borderColor, backgrounds};
      })()`);
      assert.equal(edges.length, 3);
      for (const edge of edges) {
        assert.notEqual(edge, groupEdge);
        for (const face of backgrounds) {
          const [low, high] = [luminance(edge), luminance(face)].sort((a, b) => a - b);
          assert.ok((high + 0.05) / (low + 0.05) >= 3, `${dir}/${theme}/${palette}: ${edge} on ${face}`);
        }
      }
    }
    // Local control overrides must not recolor the grouping edge. Older token sheets still work.
    for (const [value, expected] of [['teal', 'rgb(0, 128, 128)'], ['initial', 'rgb(128, 0, 128)']]) {
      const borders = await evaluate(`(() => {
        const group = document.querySelector('fieldset');
        group.style.setProperty('--ui-border-strong', 'purple');
        group.style.setProperty('--ui-control-border', '${value}');
        return [group, ...group.querySelectorAll('input,select,button')].map(el => getComputedStyle(el).borderColor);
      })()`);
      assert.deepEqual(borders, ['rgb(128, 0, 128)', expected, expected, expected]);
    }
  }));

for (const adapter of ['React', 'Vue'] as const) {
  test(`${adapter} text primitives use the control edge but retain their invalid border and focus ring`,
    {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
      const controls = adapter === 'React' ? renderToStaticMarkup(<><Input/><Textarea/><Select/></>)
        : await renderToString(h('div', [h(Vue.Input), h(Vue.Textarea), h(Vue.Select)]));
      const sheets = adapter === 'React' ? ['tokens', 'react'] : ['vue'];
      const links = sheets.map(name => `<link rel="stylesheet" href="${new URL(`../styles/${name}.css`, import.meta.url)}">`).join('');
      const dir = await mkdtemp(join(tmpdir(), 'baft-control-edge-'));
      try {
        const page = join(dir, 'primitives.html');
        await writeFile(page, `<!doctype html>${links}<main>${controls}</main>`);
        await withChromiumBrowser(async ({send, evaluate}) => {
          const url = pathToFileURL(page).href;
          await send('Emulation.setFocusEmulationEnabled', {enabled: true});
          await send('Page.navigate', {url});
          await waitFor('primitive styles', async () => await evaluate(`location.href === ${JSON.stringify(url)} && document.readyState === 'complete'`) || undefined);
          for (const [theme, dir] of [['light', 'ltr'], ['dark', 'rtl']]) {
            await evaluate(`Object.assign(document.documentElement, {dir:'${dir}',className:'${theme}'}); document.documentElement.dataset.theme='${theme}'`);
            for (const tag of ['input', 'textarea', 'select']) {
              const result = await evaluate(`(() => {
                const el = document.querySelector('${tag}');
                const style = getComputedStyle(el);
                const token = (name) => { el.style.color = 'var(' + name + ')'; return style.color; };
                const normal = style.borderInlineStartColor;
                const expected = token('--ui-control-border');
                el.style.setProperty('--ui-control-border', 'teal');
                const override = style.borderColor;
                el.focus();
                const focus = style.borderColor;
                el.setAttribute('aria-invalid', 'true');
                const error = style.borderColor, width = style.borderWidth, ring = style.outlineColor, outline = style.outlineStyle;
                const primary = token('--ui-primary');
                el.removeAttribute('aria-invalid'); el.blur(); el.removeAttribute('style');
                return {normal, expected, override, focus, primary, error, width, ring, outline};
              })()`);
              const label = `${adapter}/${tag}/${theme}/${dir}`;
              assert.equal(result.normal, result.expected, label);
              assert.equal(result.override, 'rgb(0, 128, 128)', label);
              assert.equal(result.focus, result.primary, label);
              assert.equal(result.error, theme === 'dark' ? 'rgb(252, 165, 165)' : 'rgb(185, 28, 28)', label);
              assert.equal(result.width, '2px', label);
              assert.equal(result.ring, result.primary, label);
              assert.equal(result.outline, 'solid', label);
            }
          }
        });
      } finally { await rm(dir, {recursive: true, force: true}); }
    });
}
