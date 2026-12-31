import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('weekday and duration controls support native forms, keyboard and Angular CVA in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-scheduling-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/scheduling-inputs.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {Component, createComponent} from '@angular/core';
      import {FormControl, ReactiveFormsModule} from '@angular/forms'; import {createApplication} from '@angular/platform-browser';
      import {BaftWeekdayPickerComponent as AW, BaftDurationPickerComponent as AD} from ${JSON.stringify(join(dir, 'angular/scheduling-inputs.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp, h, ref, nextTick} from 'vue';
      import {BaftWeekdayPicker as RW, BaftDurationPicker as RD} from './react';
      import {BaftWeekdayPicker as VW, BaftDurationPicker as VD} from './vue';
      const options=[0,60,1800];
      const AngularForm=Component({standalone:true,imports:[ReactiveFormsModule,AW,AD],
        template:'<baft-weekday-picker label="Days" locale="en" name="days" [formControl]="days" />' +
          '<baft-duration-picker label="Duration" locale="en" name="seconds" required [options]="options" [formControl]="duration" />'})(class {
          days=new FormControl([1,7],{nonNullable:true}); duration=new FormControl(1800); options=options;
        });
      (async()=>{
        const app=await createApplication();
        for(const framework of ['React','Vue','Angular']) {
          const form=document.createElement('form'); form.id=framework; document.body.append(form);
          const host=document.createElement('div'); form.append(host);
          if(framework==='React') {
            const root=createRoot(host);
            function View(){const [days,setDays]=React.useState([1,7]),[duration,setDuration]=React.useState(1800);
              return React.createElement(React.Fragment,null,
                React.createElement(RW,{label:'Days',locale:'en',name:'days',value:days,onValueChange:setDays}),
                React.createElement(RD,{label:'Duration',locale:'en',name:'seconds',options,value:duration,onValueChange:setDuration,required:true}));}
            flushSync(()=>root.render(React.createElement(View)));
          } else if(framework==='Vue') {
            const days=ref([1,7]), duration=ref(1800);
            createApp({setup:()=>()=>[
              h(VW,{label:'Days',locale:'en',name:'days',modelValue:days.value,'onUpdate:modelValue':v=>{days.value=v;}}),
              h(VD,{label:'Duration',locale:'en',name:'seconds',options,required:true,modelValue:duration.value,
                'onUpdate:modelValue':v=>{duration.value=v;}}),
            ]}).mount(host);
          } else {
            const view=createComponent(AngularForm,{environmentInjector:app.injector,hostElement:host});
            app.attachView(view.hostView); app.tick();
            window.disableAngular=()=>{view.instance.days.disable();view.instance.duration.disable();app.tick();};
          }
        }
        await nextTick();window.fixtureReady=true;
      })().catch(e=>{window.fixtureError=String(e.stack??e);});
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'),
      define: {'process.env.NODE_ENV': '"production"'}});
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 640}});
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.setContent('<!doctype html><html lang="en"><body></body></html>');
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.waitForFunction(() => (window as any).fixtureReady || (window as any).fixtureError);
      assert.equal(await page.evaluate(() => (window as any).fixtureError), undefined);
      for (const framework of ['React', 'Vue', 'Angular']) {
        const form = page.locator('#' + framework);
        const read = () => form.evaluate(node => {
          const data = new FormData(node as HTMLFormElement);
          return {days: data.getAll('days'), seconds: data.get('seconds'), valid: (node as HTMLFormElement).checkValidity()};
        });
        assert.deepEqual(await read(), {days: ['1', '7'], seconds: '1800', valid: true}, framework);
        await form.getByRole('checkbox', {name: 'Tuesday'}).focus();
        await page.keyboard.press('Space');
        await expect.poll(async () => (await read()).days, framework).toEqual(['1', '2', '7']);
        const clear = form.getByRole('button', {name: 'Clear'});
        await clear.focus(); await page.keyboard.press('Enter');
        await expect.poll(async () => (await read()).days, framework).toEqual([]);
        await expect(clear).toBeFocused();
        await expect(clear).toHaveAttribute('aria-disabled', 'true');
        await form.getByRole('button', {name: 'Select all'}).click();
        await expect.poll(async () => (await read()).days.length, framework).toBe(7);
        const select = form.getByRole('combobox', {name: 'Duration'});
        await select.selectOption('');
        assert.equal((await read()).valid, false, framework);
        await select.selectOption('0');
        assert.deepEqual((await read()).seconds, '0', framework);
        assert.equal((await read()).valid, true, framework);
      }
      // A native checkbox and a second action can occur before Angular's next
      // scheduled render. The form must reflect the final model immediately.
      await page.locator('#Angular').evaluate(node => {
        (node.querySelector('input[value="2"]') as HTMLInputElement).click();
        (node.querySelectorAll('.bf-weekdays__footer button')[1] as HTMLButtonElement).click();
      });
      await expect.poll(() => page.locator('#Angular').evaluate(node => new FormData(node as HTMLFormElement).getAll('days'))).toEqual([]);
      await page.evaluate(() => (window as any).disableAngular());
      assert.equal(await page.locator('#Angular input:disabled').count(), 7);
      assert.equal(await page.locator('#Angular select').isDisabled(), true);
      assert.deepEqual(errors, []);
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 150});}
});
