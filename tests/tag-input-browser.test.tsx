import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, firefox, webkit, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('tag drafts survive form submission and removing tags preserves keyboard focus across adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-tag-input-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/tag-input.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {Component,createComponent,signal} from '@angular/core';
      import {createApplication} from '@angular/platform-browser';
      import {FormControl,ReactiveFormsModule} from '@angular/forms';
      import {BaftTagInputComponent as AT} from ${JSON.stringify(join(dir, 'angular/tag-input.js'))};
      import React,{useState} from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {BaftTagInput as RT} from './react/tag-input'; import {BaftTagInput as VT} from './vue/extra';
      import {createApp,h,ref,nextTick} from 'vue';
      const initial=['Alpha','Beta','Gamma'], commitOnBlur=!window.optOut; window.submissions={};
      function ReactView(){const [value,set]=useState(initial);return React.createElement('form',{
        onSubmit:e=>{e.preventDefault();window.submissions.React=[...value];}},
        React.createElement(RT,{label:'Tags',locale:'en',value,commitOnBlur,onValueChange:set}),
        React.createElement('button',{type:'submit'},'Save'));}
      const VueView={setup(){const value=ref(initial);return ()=>h('form',{onSubmit:e=>{e.preventDefault();window.submissions.Vue=[...value.value];}},[
        h(VT,{label:'Tags',locale:'en',commitOnBlur,modelValue:value.value,'onUpdate:modelValue':v=>value.value=v}),h('button',{type:'submit'},'Save')]);}};
      const AngularView=Component({standalone:true,imports:[AT,ReactiveFormsModule],template:
        '<form (submit)="submit($event)"><baft-tag-input label="Tags" locale="en" [commitOnBlur]="commitOnBlur" [formControl]="control"/>'+
        '<button type="submit">Save</button></form>'})(class {commitOnBlur=commitOnBlur;control=new FormControl(initial,{nonNullable:true,updateOn:'blur'});
          submit(e){e.preventDefault();window.submissions.Angular=[...this.control.value];}});
      (async()=>{const app=await createApplication();for(const name of ['React','Vue','Angular']){
        const host=document.createElement('section');host.id=name;document.body.append(host);
        if(name==='React'){const root=createRoot(host);flushSync(()=>root.render(React.createElement(ReactView)));}
        else if(name==='Vue')createApp(VueView).mount(host);
        else {const view=createComponent(AngularView,{environmentInjector:app.injector,hostElement:host});app.attachView(view.hostView);app.tick();}}
        await nextTick();window.ready=true;})().catch(e=>window.error=String(e.stack??e));
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'),
      define: {'process.env.NODE_ENV': '"production"'}});
    const engines = process.env.BAFT_TAG_CROSS_BROWSER === '1' ? [chromium, firefox, webkit] : [chromium];
    for (const engine of engines) {
      const instance = await engine.launch({executablePath: engine === chromium ? browser : undefined});
      try {
        for (const touch of [false, true]) {
          const page = await instance.newPage({hasTouch: touch, isMobile: touch && engine !== firefox, viewport: {width: 390, height: 700}});
          try {
            await page.setContent('<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><button id="outside">Outside</button></body></html>');
            await page.addScriptTag({path: join(dir, 'fixture.js')});
            await page.waitForFunction(() => (window as any).ready || (window as any).error);
            assert.equal(await page.evaluate(() => (window as any).error), undefined);
            for (const name of ['React', 'Vue', 'Angular']) {
              const host = page.locator('#' + name), input = host.getByRole('textbox', {name: 'Tags'});
              await input.fill('Delta');
              const save = host.getByRole('button', {name: 'Save'});
              if (touch) await save.tap(); else await save.click();
              assert.deepEqual(await page.evaluate(name => (window as any).submissions[name], name), ['Alpha', 'Beta', 'Gamma', 'Delta'], `${engine.name()} ${name} touch=${touch}`);
              await host.getByRole('button', {name: 'Remove Beta'}).focus();
              await page.keyboard.press('Enter');
              await expect(host.getByRole('button', {name: 'Remove Gamma'})).toBeFocused();
              await page.keyboard.press('Enter');
              await expect(host.getByRole('button', {name: 'Remove Delta'})).toBeFocused();
              await input.fill('Alpha');
              await page.locator('#outside').focus();
              await expect(host.getByRole('status')).toContainText('already been added');
              await expect(page.locator('#outside')).toBeFocused();
              await input.fill('');
              await input.press('Enter');
              assert.deepEqual(await page.evaluate(name => (window as any).submissions[name], name), ['Alpha', 'Delta']);
              await input.fill('Epsilon');
              await host.locator('form').evaluate(form => (form as HTMLFormElement).requestSubmit());
              assert.deepEqual(await page.evaluate(name => (window as any).submissions[name], name), ['Alpha', 'Delta', 'Epsilon']);
            }
          } finally {await page.close();}
        }
        const page = await instance.newPage();
        try {
          await page.setContent('<!doctype html><html lang="en"><body></body></html>');
          await page.evaluate(() => {(window as any).optOut = true;});
          await page.addScriptTag({path: join(dir, 'fixture.js')});
          await page.waitForFunction(() => (window as any).ready || (window as any).error);
          assert.equal(await page.evaluate(() => (window as any).error), undefined);
          for (const name of ['React', 'Vue', 'Angular']) {
            const host = page.locator('#' + name), input = host.getByRole('textbox', {name: 'Tags'});
            await input.fill('Draft');
            await host.getByRole('button', {name: 'Save'}).click();
            assert.deepEqual(await page.evaluate(name => (window as any).submissions[name], name), ['Alpha', 'Beta', 'Gamma']);
            await expect(input).toHaveValue('Draft');
            await input.press('Enter');
            await expect(host.getByRole('button', {name: 'Remove Draft'})).toBeVisible();
          }
        } finally {await page.close();}
      } finally {await instance.close();}
    }
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 150});}
});
