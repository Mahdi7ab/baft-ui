import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {chromium, expect} from '@playwright/test';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('tooltips stay in the viewport, follow their trigger and dismiss across adapters',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-tooltip-'));
    try {
      const {options} = readConfiguration(resolve('angular/tsconfig.json'));
      const {diagnostics} = performCompilation({rootNames: [resolve('angular/tooltip.ts')],
        options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics(diagnostics), '');
      await build({stdin: {resolveDir: process.cwd(), loader: 'ts', contents: `
        import '@angular/compiler';
        import {createElement} from 'react';
        import {createRoot} from 'react-dom/client';
        import {createApp, h, reactive} from 'vue';
        import {createComponent} from '@angular/core';
        import {createApplication} from '@angular/platform-browser';
        import {BaftTooltip as ReactTooltip} from ${JSON.stringify(resolve('react/tooltip.tsx'))};
        import {BaftTooltip as VueTooltip} from ${JSON.stringify(resolve('vue/extra.ts'))};
        import {BaftTooltipComponent} from ${JSON.stringify(join(dir, 'angular/tooltip.js'))};
        (async () => {
          const props = {label: 'Help', text: 'A longer explanation for this control.'};
          const app = await createApplication();
          const angular = createComponent(BaftTooltipComponent, {environmentInjector: app.injector,
            hostElement: document.querySelector('#angular baft-tooltip')!});
          for (const [key, value] of Object.entries(props)) angular.setInput(key, value);
          app.attachView(angular.hostView);
          app.tick();
          const react = createRoot(document.querySelector('#react')!);
          const state = reactive({placement: 'bottom'});
          createApp({render: () => h(VueTooltip, {...props, placement: state.placement})}).mount('#vue');
          const render = (placement: 'top' | 'bottom') => {
            angular.setInput('placement', placement); app.tick();
            react.render(createElement(ReactTooltip, {...props, placement}));
            state.placement = placement;
          };
          render('bottom');
          Object.assign(window, {setPlacement: render, ready: true});
        })().catch(error => {document.querySelector('output')!.textContent = String(error.stack ?? error);});
      `}, bundle: true, jsx: 'automatic', nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js')});
      for (const name of ['tokens', 'extra-components']) await copyFile(resolve(`styles/${name}.css`), join(dir, `${name}.css`));
      const html = join(dir, 'index.html');
      await writeFile(html, `<!doctype html><html lang="en"><meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="extra-components.css">
        <style>section {position:fixed; left:0; top:0; width:max-content} [hidden] {display:none!important}</style>
        <section id="react"></section><section id="angular"><baft-tooltip></baft-tooltip></section>
        <section id="vue"></section><input id="outside" aria-label="Search" style="position:fixed;left:0;top:100px">
        <output></output><script src="fixture.js"></script>`);
      const chrome = await chromium.launch({executablePath: browser});
      try {
        const page = await chrome.newPage({viewport: {width: 320, height: 240}});
        await page.goto(pathToFileURL(html).href);
        await page.waitForFunction(() => (window as any).ready || document.querySelector('output')?.textContent);
        assert.equal(await page.locator('output').textContent(), '');
        for (const adapter of ['react', 'angular', 'vue']) for (const direction of ['ltr', 'rtl']) {
          await page.evaluate(({adapter, direction}) => {
            document.documentElement.dir = direction;
            for (const section of document.querySelectorAll<HTMLElement>('section')) {
              section.hidden = section.id !== adapter;
              section.style.left = 'calc(100vw - 40px)';
              section.style.top = 'calc(100vh - 40px)';
            }
            (window as any).setPlacement('bottom');
            window.dispatchEvent(new Event('resize'));
          }, {adapter, direction});
          const trigger = page.locator(`#${adapter} button`);
          const tip = page.locator(`#${adapter} [role=tooltip]`);
          await expect(trigger).toHaveAccessibleName('Help');
          await expect(trigger.locator('svg[aria-hidden=true][focusable=false]')).toHaveCount(1);
          await trigger.focus();
          await expect(tip).toBeVisible();
          await expect(tip).toHaveAttribute('data-side', 'top');
          const bounds = await tip.boundingBox();
          assert.ok(bounds && bounds.x >= 7 && bounds.x + bounds.width <= 313 &&
            bounds.y >= 7 && bounds.y + bounds.height <= 233, `${adapter} ${direction}: ${JSON.stringify(bounds)}`);
          await page.evaluate(adapter => {
            document.getElementById(adapter)!.style.top = '100px';
            (window as any).setPlacement('top');
            window.dispatchEvent(new Event('scroll'));
          }, adapter);
          await expect(tip).toHaveAttribute('data-side', 'top');
          await expect.poll(async () => (await tip.boundingBox())?.y ?? 0).toBeGreaterThan(8);
          await page.evaluate(adapter => {
            document.getElementById(adapter)!.style.top = '4px';
            window.dispatchEvent(new Event('scroll'));
          }, adapter);
          await expect(tip).toHaveAttribute('data-side', 'bottom');
          await page.keyboard.press('Escape');
          await expect(tip).toBeHidden();
          await expect(trigger).toBeFocused();
          await trigger.blur();
          await page.mouse.move(0, 0);
          await trigger.hover();
          await expect(tip).toBeVisible();
          const hovered = await tip.boundingBox();
          assert.ok(hovered);
          await page.mouse.move(hovered.x + hovered.width / 2, hovered.y + hovered.height / 2);
          await expect(tip).toBeVisible();
          await page.mouse.move(0, 0);
          await expect(tip).toBeHidden();
          // A hovered tooltip must not consume Escape intended for another control.
          await trigger.hover(); await expect(tip).toBeVisible();
          const outside = page.locator('#outside');
          await outside.fill('query');
          await outside.evaluate(el => el.addEventListener('keydown', event => {
            if (event.key === 'Escape') { (el as HTMLInputElement).value = ''; event.stopPropagation(); }
          }, {once: true}));
          await page.keyboard.press('Escape');
          await expect(outside).toHaveValue('');
          await expect(tip).toBeHidden();
          await expect(outside).toBeFocused();
        }
      } finally { await chrome.close(); }
    } finally { await rm(dir, {recursive: true, force: true, maxRetries: 10, retryDelay: 100}); }
  });
