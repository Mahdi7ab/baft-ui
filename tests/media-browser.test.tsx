import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('image preview, navigation, failures and empty-state actions work in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-media-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/media.ts'), resolve('angular/presentation/carousel.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {Component,createComponent} from '@angular/core'; import {createApplication} from '@angular/platform-browser';
      import {BaftEmptyStateComponent as AE,BaftImageGalleryComponent as AG} from ${JSON.stringify(join(dir, 'angular/media.js'))};
      import {BaftCarouselComponent as AC} from ${JSON.stringify(join(dir, 'angular/presentation/carousel.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp,h,nextTick} from 'vue';
      import {BaftEmptyState as RE,BaftImageGallery as RG,BaftCarousel as RC} from './react';
      import {BaftEmptyState as VE,BaftImageGallery as VG,BaftCarousel as VC} from './vue';
      const images=['one','two','bad'].map(id=>({id,src:'https://baft.test/'+id+'.svg',alt:id,caption:id}));
      const slides=[{id:'bad',title:'Broken slide',image:{src:images[2].src,alt:'Missing photo'}}];
      const primary={label:'Create'},secondary={label:'Help',href:'#help'};window.events=[];
      const AV=Component({standalone:true,imports:[AE,AG,AC],template:
        '<baft-empty-state title="No orders" [headingLevel]="4" [primary]="primary" [secondary]="secondary" (primaryAction)="record()" />'+
        '<baft-image-gallery label="Photos" locale="en" [images]="images" (indexChange)="record($event)" />'+
        '<baft-carousel label="Updates" locale="en-US" [slides]="slides" />'})(class {
          images=images;slides=slides;primary=primary;secondary=secondary;record(v='create'){window.events.push(v);}
        });
      (async()=>{const app=await createApplication();
        for(const framework of ['React','Vue','Angular']) {
          const host=document.createElement('section');host.id=framework;document.body.append(host);
          if(framework==='React'){const root=createRoot(host);flushSync(()=>root.render(React.createElement(React.Fragment,null,
            React.createElement(RE,{title:'No orders',headingLevel:4,primary,secondary,onPrimaryAction:()=>window.events.push('create')}),
            React.createElement(RG,{label:'Photos',locale:'en',images,onIndexChange:v=>window.events.push(v)}),
            React.createElement(RC,{label:'Updates',locale:'en-US',slides}))));}
          else if(framework==='Vue'){createApp({render:()=>h('div',[
            h(VE,{title:'No orders',headingLevel:4,primary,secondary,onPrimaryAction:()=>window.events.push('create')}),
            h(VG,{label:'Photos',locale:'en',images,'onUpdate:index':v=>window.events.push(v)}),h(VC,{label:'Updates',locale:'en-US',slides})])}).mount(host);}
          else {const view=createComponent(AV,{environmentInjector:app.injector,hostElement:host});app.attachView(view.hostView);app.tick();}
        }
        await nextTick();window.ready=true;
      })().catch(e=>{window.error=String(e.stack??e);});
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'), define: {'process.env.NODE_ENV': '"production"'}});
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 640}});
      const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
      await page.route('https://baft.test/**', route => route.request().url().includes('bad.svg')
        ? route.fulfill({status: 404, body: ''})
        : route.fulfill({contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="30"><rect width="40" height="30" fill="blue"/></svg>'}));
      await page.setContent('<!doctype html><html lang="en"><body></body></html>');
      await page.addStyleTag({content: '.bf-image-gallery__thumbs{display:flex;overflow-x:auto;width:200px}.bf-image-gallery__thumbs button{flex:0 0 80px}'});
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.waitForFunction(() => (window as any).ready || (window as any).error);
      assert.equal(await page.evaluate(() => (window as any).error), undefined);
      for (const framework of ['React', 'Vue', 'Angular']) {
        const host = page.locator('#' + framework), gallery = host.getByRole('region', {name: 'Photos'});
        await expect(host.getByRole('heading', {name: 'No orders', level: 4})).toBeVisible();
        await expect(host.getByRole('link', {name: 'Help'})).toHaveAttribute('href', '#help');
        await host.getByRole('button', {name: 'Create'}).click();
        assert.equal(await page.evaluate(() => (window as any).events.at(-1)), 'create');
        const thumbs = gallery.getByRole('navigation', {name: 'Image navigation'}).getByRole('button');
        await expect(thumbs).toHaveCount(3);
        await host.evaluate(node => node.setAttribute('dir', 'rtl'));
        await thumbs.nth(0).focus(); await page.keyboard.press('ArrowLeft');
        await expect(thumbs.nth(1)).toBeFocused(); await expect(thumbs.nth(1)).toHaveAttribute('aria-current', 'true');
        const opener = gallery.getByRole('button', {name: /Open full-size image/});
        await opener.click(); const dialog = page.getByRole('dialog', {name: 'Image preview'});
        await expect(dialog).toBeVisible();
        await dialog.getByRole('button', {name: 'Next image'}).click();
        await expect(dialog.getByText(/Image could not be loaded/)).toBeVisible();
        await page.keyboard.press('Escape'); await expect(dialog).toBeHidden();
        await expect(thumbs.nth(2)).toBeFocused();
        // The opener may be replaced when the selected image fails. Return focus to a surviving control.
        await gallery.getByRole('button', {name: 'Previous image'}).click();
        await expect(opener).toBeVisible(); await opener.click();
        await page.getByRole('dialog', {name: 'Image preview'}).getByRole('button', {name: 'Close image preview'}).click();
        await expect(opener).toBeFocused();
        await expect(host.locator('.bf-carousel__image-error')).toContainText('Image could not be loaded');
      }
      assert.deepEqual(errors, []);
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 150});}
});
