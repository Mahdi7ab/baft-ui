import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BusyIndicator} from '../react/feedback/busy';
import {BaftSkeleton} from '../react/skeleton';
import {browser, waitFor, withChromiumBrowser} from './helpers/reference-browser';

const variants = ['text', 'avatar', 'media'] as const;

test('loading placeholders and the static busy spinner remain distinct in forced colors',
  {skip: !browser && 'Set CHROME_BIN to run'}, async t => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-loading-colors-'));
    try {
      const page = join(dir, 'index.html');
      const styles = ['tokens', 'components'].map(name =>
        `<link rel="stylesheet" href="${pathToFileURL(resolve(`styles/${name}.css`)).href}">`).join('');
      const fixture = renderToStaticMarkup(<main style={{width: 240}}>
        {variants.map(variant => <section key={variant} id={variant}><BaftSkeleton variant={variant}/></section>)}
        <BusyIndicator busy label="Saving"/>
      </main>);
      await writeFile(page, `<!doctype html><meta charset="utf-8">${styles}${fixture}`);
      await withChromiumBrowser(async ({send, evaluate}) => {
        const media = (colors: string) => send('Emulation.setEmulatedMedia', {features: [
          {name: 'forced-colors', value: colors}, {name: 'prefers-reduced-motion', value: 'reduce'},
        ]});
        await media('none');
        await send('Page.navigate', {url: pathToFileURL(page).href});
        await waitFor('loading fixture and styles', async () => await evaluate(
          `document.readyState === 'complete' && document.querySelector('#media .bf-skeleton') !== null`) || undefined);
        const bounds = (variant: string) => evaluate(`Array.from(document.querySelectorAll('#${variant} .bf-skeleton > span'),
          el => { const {x,y,width,height} = el.getBoundingClientRect(); return {x,y,width,height}; })`);
        const normal = await Promise.all(variants.map(bounds));
        await media('active');
        assert.ok(await evaluate(`matchMedia('(forced-colors: active) and (prefers-reduced-motion: reduce)').matches`));
        // Resolve system colors in this browser's palette instead of assuming their RGB values.
        const palette = await evaluate(`(() => {
          const probe = document.createElement('span'); document.body.append(probe);
          const colors = ['CanvasText', 'GrayText', 'ButtonText', 'ButtonBorder', 'Highlight', 'LinkText', 'Canvas']
            .map(keyword => { probe.style.color = keyword; return getComputedStyle(probe).color; });
          probe.remove(); return {ink: colors.slice(0, -1), canvas: colors.at(-1)};
        })()`);
        for (const [i, variant] of variants.entries()) await t.test(variant, async () => {
          assert.equal(normal[i].length, variant === 'text' ? 3 : 1);
          assert.deepEqual(await bounds(variant), normal[i], 'the border must fit inside the normal placeholder');
          const borders = await evaluate(`Array.from(document.querySelectorAll('#${variant} .bf-skeleton > span'), el => {
            const css = getComputedStyle(el);
            return ['Top','Right','Bottom','Left'].map(side => [css['border'+side+'Width'],
              css['border'+side+'Style'], css['border'+side+'Color']]);
          })`);
          for (const sides of borders) for (const [width, style, color] of sides) {
            assert.equal(width, '1px'); assert.equal(style, 'solid');
            assert.ok(palette.ink.includes(color), `expected system ink, got ${color}`);
            assert.notEqual(color, palette.canvas, 'border must be visible against the canvas');
          }
        });
        await t.test('busy spinner', async () => {
          const spinner = await evaluate(`(() => {
            const css = getComputedStyle(document.querySelector('.bf-busy-status span'), '::before');
            return {content: css.content, animation: css.animationName, sides: ['Top','Right','Bottom','Left']
              .map(side => [css['border'+side+'Style'], parseFloat(css['border'+side+'Width']), css['border'+side+'Color']])};
          })()`);
          assert.notEqual(spinner.content, 'none'); assert.equal(spinner.animation, 'none');
          for (const [i, [style, width, color]] of spinner.sides.entries()) {
            if (i === 0) assert.match(style, /^(dotted|dashed)$/);
            else assert.equal(style, 'solid');
            assert.ok(width > 0); assert.notEqual(color, palette.canvas);
          }
        });
      });
    } finally { await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100}); }
  });
