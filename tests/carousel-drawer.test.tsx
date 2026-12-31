import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {carouselIndex, carouselKey, carouselLabels, carouselMove} from '../shared/carousel';
import {browser} from './helpers/reference-browser';

test('carousel navigation clamps, wraps and follows the writing direction', () => {
  assert.equal(carouselIndex(-2, 3), 0);
  assert.equal(carouselIndex(9, 3), 2);
  assert.equal(carouselIndex(NaN, 3), 0);
  assert.equal(carouselIndex(2, 0), 0);
  assert.equal(carouselMove(0, 3, 'previous'), 0);
  assert.equal(carouselMove(2, 3, 'next'), 2);
  assert.equal(carouselMove(0, 3, 'previous', true), 2);
  assert.equal(carouselMove(2, 3, 'next', true), 0);
  assert.equal(carouselMove(1, 3, 'last'), 2);
  assert.equal(carouselKey('ArrowLeft', true), 'next');
  assert.equal(carouselKey('ArrowLeft', false), 'previous');
  assert.equal(carouselKey('ArrowRight', false), 'next');
  assert.equal(carouselKey('Home', true), 'first');
  assert.equal(carouselKey('Tab', false), null);
  assert.equal(carouselLabels('en-US').failed, 'Image could not be loaded');
});

test('carousel and modal drawer work with keyboard, focus and direction in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-carousel-drawer-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({
      rootNames: [resolve('angular/presentation/carousel.ts'), resolve('angular/feedback/drawer.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir},
    });
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler';
      import {createApplication} from '@angular/platform-browser';
      import {createComponent} from '@angular/core';
      import {BaftCarouselComponent} from ${JSON.stringify(join(dir, 'angular/presentation/carousel.js'))};
      import {BaftDrawerComponent} from ${JSON.stringify(join(dir, 'angular/feedback/drawer.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp, createVNode, h, ref, nextTick} from 'vue';
      import {BaftCarousel as RC} from './react/carousel'; import {BaftDrawer as RD} from './react/drawer';
      import {BaftCarousel as VC} from './vue/carousel'; import {BaftDrawer as VD} from './vue/drawer';
      const slides = [{id:'a',title:'First'}, {id:'b',title:'Second'},
        {id:'c',title:'Third',image:{src:'data:image/png;base64,invalid',alt:'Delivery photo'}}];
      (async () => {
        const app = await createApplication();
        for (const framework of ['React','Vue','Angular']) {
          const section = document.createElement('section'); section.id = framework; section.dir = 'rtl';
          document.body.append(section);
          const carousel = document.createElement('div'), opener = document.createElement('button'), host = document.createElement('div');
          opener.textContent = 'Open drawer'; section.append(carousel, opener, host);
          if (framework === 'React') {
            const root = createRoot(carousel), drawer = createRoot(host);
            function Carousel() { const [index,set] = React.useState(0);
              return React.createElement(RC,{label:'Updates',locale:'en',slides,index,onIndexChange:set}); }
            flushSync(() => root.render(React.createElement(Carousel)));
            opener.onclick = () => flushSync(() => drawer.render(React.createElement(RD,{title:'Details',locale:'en',
              onDismiss: () => flushSync(() => drawer.render(null))}, React.createElement('button',null,'Action'))));
          } else if (framework === 'Vue') {
            const index = ref(0), open = ref(false);
            createApp({setup: () => () => createVNode(VC,{label:'Updates',locale:'en',slides,modelValue:index.value,
              'onUpdate:modelValue': v => {index.value = v;}})}).mount(carousel);
            createApp({setup: () => () => open.value ? createVNode(VD,{title:'Details',locale:'en',
              onDismiss: () => {open.value = false;}},{default: () => h('button','Action')}) : null}).mount(host);
            opener.onclick = () => {open.value = true;};
          } else {
            const c = createComponent(BaftCarouselComponent,{environmentInjector:app.injector,hostElement:carousel});
            c.setInput('label','Updates'); c.setInput('locale','en'); c.setInput('slides',slides);
            c.instance.index.subscribe(v => c.setInput('index',v));
            app.attachView(c.hostView); app.tick();
            opener.onclick = () => {
              const drawerHost = document.createElement('div'); section.append(drawerHost);
              const el = document.createElement('button'); el.textContent = 'Action';
              const d = createComponent(BaftDrawerComponent,{environmentInjector:app.injector,hostElement:drawerHost,projectableNodes:[[el]]});
              d.setInput('heading','Details'); d.setInput('locale','en');
              d.instance.dismissed.subscribe(() => {app.detachView(d.hostView); d.destroy();});
              app.attachView(d.hostView); app.tick();
            };
          }
        }
        await nextTick(); window.fixtureReady = true;
      })().catch(error => {window.fixtureError = String(error.stack ?? error);});
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'),
      define: {'process.env.NODE_ENV': '"production"'}});
    await writeFile(join(dir, 'fixture.html'), '<!doctype html><html lang="en"><body></body></html>');
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 800}});
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(new URL('file:///' + join(dir, 'fixture.html').replaceAll('\\', '/')).href);
      for (const css of ['tokens', 'carousel', 'pattern-dialog', 'drawer', 'data-grid', 'accessibility']) {
        await page.addStyleTag({content: await readFile(resolve(`styles/${css}.css`), 'utf8')});
      }
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.addScriptTag({path: createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
      await page.waitForFunction(() => (window as any).fixtureReady || (window as any).fixtureError);
      assert.equal(await page.evaluate(() => (window as any).fixtureError ?? ''), '');
      for (const framework of ['React', 'Vue', 'Angular']) {
        const section = page.locator('#' + framework);
        const carousel = section.getByRole('region', {name: 'Updates'});
        const next = carousel.getByRole('button', {name: 'Next'});
        await expect(carousel.getByRole('heading', {name: 'First'})).toBeVisible();
        await expect(carousel.getByRole('button', {name: 'Previous'})).toHaveAttribute('aria-disabled', 'true');
        await next.focus(); await next.press('ArrowLeft');
        await expect(carousel.getByRole('heading', {name: 'Second'})).toBeVisible();
        await next.press('End');
        await expect(carousel.getByRole('status')).toContainText('Slide 3 of 3');
        await expect(carousel.locator('.bf-carousel__image-error')).toContainText('Delivery photo');
        await expect(next).toHaveAttribute('aria-disabled', 'true');
        await next.press('Enter');
        await expect(carousel.getByRole('heading', {name: 'Third'})).toBeVisible();
        await next.press('Home');
        await expect(carousel.getByRole('heading', {name: 'First'})).toBeVisible();
        await section.evaluate(el => {el.setAttribute('dir', 'ltr');});
        await next.press('ArrowRight');
        await expect(carousel.getByRole('heading', {name: 'Second'})).toBeVisible();
        await page.setViewportSize({width: 900, height: 800});
        const opener = section.getByRole('button', {name: 'Open drawer'});
        await opener.click();
        const dialog = page.getByRole('dialog', {name: 'Details'});
        await expect(dialog, framework + ': ' + errors.join('; ')).toBeVisible();
        assert.equal(await dialog.evaluate(el => el.matches(':modal')), true);
        assert.equal(await dialog.evaluate(el => el.contains(document.activeElement)), true);
        const ltr = await dialog.boundingBox();
        assert.ok(ltr && Math.abs(ltr.x + ltr.width - 900) < 2, framework + ' LTR end');
        const violations = await page.evaluate(async () => (await (window as any).axe.run(document.querySelector('dialog'))).violations);
        assert.deepEqual(violations.map((v: any) => v.id), [], framework);
        await page.keyboard.press('Escape');
        await expect(dialog).toHaveCount(0);
        await expect(opener).toBeFocused();
        await section.evaluate(el => {el.setAttribute('dir', 'rtl');});
        await opener.click();
        await expect(dialog).toBeVisible();
        const rtl = await dialog.boundingBox();
        assert.ok(rtl && Math.abs(rtl.x) < 2, framework + ' RTL end');
        await dialog.getByRole('button', {name: 'Close'}).click();
        await expect(dialog).toHaveCount(0);
        await expect(opener).toBeFocused();
        await page.setViewportSize({width: 320, height: 800});
      }
      const padding = await page.evaluate(() => {
        const grid = document.createElement('div'); grid.className = 'ui-data-grid'; document.body.append(grid);
        const code = document.createElement('pre'); code.className = 'bf-code-content'; document.body.append(code);
        return [getComputedStyle(grid).scrollPaddingBlockStart, getComputedStyle(code).scrollPaddingInlineStart];
      });
      assert.ok(padding.every(value => parseFloat(value) > 0), 'scroll regions leave room for focus');
      assert.deepEqual(errors, []);
    } finally { await chrome.close(); }
  } finally { await rm(dir, {recursive: true, force: true}); }
});
