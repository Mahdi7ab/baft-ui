import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {Input} from '../react/primitives';
import {BaftMenu} from '../react/navigation/menu';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

function Controls({id}: {id: string}) {
  return <section id={id}>
    <span className="bf-focus-ring">Static label</span>
    <a className="bf-focus-ring" href="#destination">Destination</a>
    <Input aria-label="Search" />
    <BaftMenu label="Navigation" links={[{label: 'Overview', href: '#overview'}]} />
  </section>;
}

for (const forcedColors of [false, true]) {
  test(`keyboard focus respects scoped ring geometry (${forcedColors ? 'forced' : 'normal'} colors)`,
    {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
      const dir = await mkdtemp(join(tmpdir(), 'baft-focus-'));
      try {
        const page = join(dir, 'index.html');
        const styles = ['tokens', 'react', 'components'].map(name =>
          `<link rel="stylesheet" href="${new URL(`../styles/${name}.css`, import.meta.url)}">`).join('');
        await writeFile(page, `<!doctype html><meta charset="utf-8">${styles}
          <style>html { background: Canvas; } #custom { --ui-focus-width: 4px; --ui-focus-offset: 6px; }</style>
          ${renderToStaticMarkup(<><Controls id="custom"/><Controls id="defaults"/></>)}`);
        await withChromiumBrowser(async ({send, evaluate}) => {
          await send('Emulation.setEmulatedMedia', {features: [{name: 'forced-colors', value: forcedColors ? 'active' : 'none'}]});
          const url = pathToFileURL(page).href;
          await send('Page.navigate', {url});
          await waitFor('focus fixture', async () => await evaluate(`location.href === ${JSON.stringify(url)} && document.readyState === 'complete'`) || undefined);
          assert.equal(await evaluate(`matchMedia('(forced-colors: active)').matches`), forcedColors);
          assert.deepEqual(await evaluate(`['--ui-focus-width', '--ui-focus-offset'].map(name =>
            getComputedStyle(document.documentElement).getPropertyValue(name).trim())`), ['2px', '2px']);

          for (const [scope, width, offset] of [['custom', 4, 6], ['defaults', 2, 2]] as const) {
            assert.equal(await evaluate(`(() => {
              const label = document.querySelector('#${scope} span.bf-focus-ring');
              const before = document.activeElement;
              label.focus();
              return !label.hasAttribute('tabindex') && document.activeElement === before && !label.matches(':focus');
            })()`), true, `${scope}: utility does not make static text focusable`);
            for (const [selector, distance] of [['a.bf-focus-ring', offset], ['input', offset], ['.bf-menu a', -offset]] as const) {
              await pressReferenceKey(send, 'Tab');
              const target = `#${scope} ${selector}`;
              const ring = await evaluate(`(() => {
                const el = document.activeElement, s = getComputedStyle(el);
                return {focused: el.matches(${JSON.stringify(target)}) && el.matches(':focus-visible'),
                  style: s.outlineStyle, width: s.outlineWidth, offset: s.outlineOffset, color: s.outlineColor};
              })()`);
              const {color, ...geometry} = ring;
              assert.deepEqual(geometry, {focused: true, style: 'solid', width: `${width}px`, offset: `${distance}px`}, target);
              if (forcedColors) {
                const canvas = await evaluate(`getComputedStyle(document.documentElement).backgroundColor`);
                assert.notEqual(color, 'rgba(0, 0, 0, 0)', `${target}: ring is not transparent`);
                assert.notEqual(color, canvas, `${target}: ring contrasts with the forced canvas`);
              }
            }
          }
        });
      } finally { await rm(dir, {recursive: true, force: true}); }
    });
}
