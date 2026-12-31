import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('comparison and copy interactions, errors and stale results work across adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-interaction-fields-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: ['image-compare', 'copy-field'].map(name => resolve(`angular/${name}.ts`)),
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {Component,createComponent,signal} from '@angular/core'; import {createApplication} from '@angular/platform-browser';
      import {BaftImageCompareComponent as AC} from ${JSON.stringify(join(dir, 'angular/image-compare.js'))};
      import {BaftCopyFieldComponent as AF} from ${JSON.stringify(join(dir, 'angular/copy-field.js'))};
      import React,{useState} from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp,h,ref,nextTick} from 'vue';
      import {BaftImageCompare as RC} from './react/image-compare'; import {BaftCopyField as RF} from './react/copy-field';
      import {BaftImageCompare as VC} from './vue/image-compare'; import {BaftCopyField as VF} from './vue/copy-field';
      const before={src:'https://baft.test/before.svg',alt:'Open parcel',label:'Before'};
      const after={src:'https://baft.test/after.svg',alt:'Sealed parcel',label:'After'};
      const broken={...before,src:'https://baft.test/broken.svg'};
      function ReactView(){const [value,setValue]=useState('ORD-1'),[disabled,setDisabled]=useState(false),[bad,setBad]=useState(false);
        return React.createElement(React.Fragment,null,React.createElement(RC,{label:'Compare',before:bad?broken:before,after,locale:'en',disabled}),
          React.createElement(RF,{label:'Order ID',value,locale:'en'}),
          React.createElement('button',{onClick:()=>setValue(v=>v==='ORD-1'?'ORD-2':'ORD-3')},'Change value'),
          React.createElement('button',{onClick:()=>setDisabled(!disabled)},'Toggle disabled'),React.createElement('button',{onClick:()=>setBad(true)},'Break image'));}
      const VueView={setup(){const value=ref('ORD-1'),disabled=ref(false),bad=ref(false);return ()=>h('div',[
        h(VC,{label:'Compare',before:bad.value?broken:before,after,locale:'en',disabled:disabled.value}),
        h(VF,{label:'Order ID',value:value.value,locale:'en'}),
        h('button',{onClick:()=>value.value=value.value==='ORD-1'?'ORD-2':'ORD-3'},'Change value'),h('button',{onClick:()=>disabled.value=!disabled.value},'Toggle disabled'),
        h('button',{onClick:()=>bad.value=true},'Break image')]);}};
      const AngularView=Component({standalone:true,imports:[AC,AF],template:
        '<baft-image-compare label="Compare" locale="en" [before]="bad() ? broken : before" [after]="after" [disabled]="disabled()"/>'+
        '<baft-copy-field label="Order ID" locale="en" [value]="value()"/>'+
        '<button (click)="change()">Change value</button><button (click)="disabled.set(!disabled())">Toggle disabled</button>'+
        '<button (click)="bad.set(true)">Break image</button>'})(class {before=before;after=after;broken=broken;
          value=signal('ORD-1');disabled=signal(false);bad=signal(false);change(){this.value.set(this.value()==='ORD-1'?'ORD-2':'ORD-3');}});
      (async()=>{const app=await createApplication();for(const framework of ['React','Vue','Angular']){
        const host=document.createElement('section');host.id=framework;document.body.append(host);
        if(framework==='React'){const root=createRoot(host);flushSync(()=>root.render(React.createElement(ReactView)));}
        else if(framework==='Vue')createApp(VueView).mount(host);
        else {const view=createComponent(AngularView,{environmentInjector:app.injector,hostElement:host});app.attachView(view.hostView);app.tick();}}
        await nextTick();window.ready=true;})().catch(e=>window.error=String(e.stack??e));
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'), define: {'process.env.NODE_ENV': '"production"'}});
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 640}}), errors: string[] = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.route('https://baft.test/**', route => route.request().url().includes('broken') ? route.fulfill({status: 404, body: ''})
        : route.fulfill({contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="30"><rect width="40" height="30" fill="blue"/></svg>'}));
      await page.setContent('<!doctype html><html lang="en"><body></body></html>');
      for (const file of ['styles/tokens.css', 'styles/image-compare.css', 'styles/copy-field.css'])
        await page.addStyleTag({content: await readFile(file, 'utf8')});
      await page.addScriptTag({content: `window.mode='success';
        Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText(value){
          window.lastCopy=value;if(window.mode==='fail')return Promise.reject(Error('denied'));
          if(window.mode==='pending')return new Promise((resolve,reject)=>{window.finishCopy=resolve;window.failCopy=reject;});
          return Promise.resolve();
        }}});`});
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.waitForFunction(() => (window as any).ready || (window as any).error);
      assert.equal(await page.evaluate(() => (window as any).error), undefined);
      for (const framework of ['React', 'Vue', 'Angular']) {
        const host = page.locator('#' + framework), range = host.getByRole('slider', {name: 'Comparison position'});
        await expect(range).toHaveValue('50'); await range.focus(); await page.keyboard.press('ArrowRight');
        await expect(range).toHaveValue('51'); await expect(range).toHaveAttribute('aria-valuetext', 'Before, 51 percent');
        await host.evaluate(node => node.setAttribute('dir', 'rtl'));
        const stage = host.locator('.bf-image-compare__stage'); await stage.scrollIntoViewIfNeeded();
        const box = (await stage.boundingBox())!;
        await page.mouse.click(box.x + box.width * .25, box.y + box.height / 2); await expect(range).toHaveValue('75');
        await host.getByRole('button', {name: 'Toggle disabled'}).click(); await expect(range).toBeDisabled();
        await host.getByRole('button', {name: 'Toggle disabled'}).click();
        await host.getByRole('button', {name: 'Break image'}).click(); await expect(host.getByText(/Image could not be loaded/)).toBeVisible();
        const field = host.getByRole('textbox', {name: 'Order ID'}), copy = host.getByRole('button', {name: 'Copy · Order ID'});
        await copy.click(); await expect(host.locator('.bf-copy-field [role=status]')).toHaveText('Text copied.');
        assert.equal(await page.evaluate(() => (window as any).lastCopy), 'ORD-1');
        await page.evaluate(() => {(window as any).mode = 'fail';}); await copy.click();
        await expect(field).toBeFocused(); await expect(host.locator('.bf-copy-field [role=status]')).toContainText('Text selected');
        assert.deepEqual(await field.evaluate((el: HTMLInputElement) => [el.selectionStart, el.selectionEnd]), [0, 5]);
        await page.evaluate(() => {(window as any).mode = 'pending';}); await copy.click();
        const change = host.getByRole('button', {name: 'Change value'}); await change.focus();
        await page.evaluate(() => (window as any).failCopy(Error('denied')));
        await expect(change).toBeFocused(); await expect(host.locator('.bf-copy-field [role=status]')).toContainText('Select the text');
        await page.evaluate(() => {(window as any).mode = 'pending';}); await copy.click();
        await change.click(); await expect(field).toHaveValue('ORD-2');
        await page.evaluate(() => (window as any).finishCopy()); await expect(host.locator('.bf-copy-field [role=status]')).toBeEmpty();
        await page.evaluate(() => {(window as any).mode = 'success';});
      }
      assert.deepEqual(errors, []);
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 150});}
});
