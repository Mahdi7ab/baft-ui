import assert from 'node:assert/strict';
import {readFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('availability and password guidance work with native forms and keyboard in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-availability-password-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/availability-picker.ts'),
      resolve('angular/password-requirements.ts'), resolve('angular/fields/password-input.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {Component, createComponent} from '@angular/core';
      import {FormControl, ReactiveFormsModule} from '@angular/forms'; import {createApplication} from '@angular/platform-browser';
      import {BaftAvailabilityPickerComponent as AA} from ${JSON.stringify(join(dir, 'angular/availability-picker.js'))};
      import {BaftPasswordRequirementsComponent as AR} from ${JSON.stringify(join(dir, 'angular/password-requirements.js'))};
      import {BaftPasswordInputComponent as AP} from ${JSON.stringify(join(dir, 'angular/fields/password-input.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp, h, ref, nextTick} from 'vue';
      import {BaftAvailabilityPicker as RA, BaftPasswordRequirements as RR, BaftPasswordInput as RP} from './react';
      import {BaftAvailabilityPicker as VA, BaftPasswordRequirements as VR, BaftPasswordInput as VP} from './vue';
      const initial = [{id:'a',date:'2026-04-06',time:'09:00'},
        {id:'b',date:'2026-04-06',time:'11:00',disabled:true},{id:'c',date:'2026-04-07',time:'14:00'}];
      const AngularForm = Component({standalone:true, imports:[ReactiveFormsModule,AA,AR,AP],
        template:'<baft-availability-picker label="Appointments" locale="en" name="appointment" timeZoneLabel="Tehran" required [slots]="slots" [formControl]="booking" />' +
          '<baft-password-input fieldId="ng-password" label="Password" locale="en" name="password" describedBy="Angular-policy" [formControl]="password" />' +
          '<baft-password-requirements [value]="password.value" [policy]="policy" descriptionId="Angular-policy" locale="en" />'})(class {
          slots=initial; booking=new FormControl(null); password=new FormControl('',{nonNullable:true});
          policy={minLength:4,requireNumber:true};
      });
      (async () => {
        const app=await createApplication(); window.updateBooking={}; window.updateSlots={};
        for(const framework of ['React','Vue','Angular']) {
          const form=document.createElement('form'); form.id=framework; form.dir='rtl'; document.body.append(form);
          const host=document.createElement('div'); form.append(host);
          if(framework==='React') {
            const root=createRoot(host);
            function View() {
              const [booking,setBooking]=React.useState(null), [password,setPassword]=React.useState(''), [slots,setSlots]=React.useState(initial);
              window.updateBooking[framework]=v=>flushSync(()=>setBooking(v)); window.updateSlots[framework]=v=>flushSync(()=>setSlots(v));
              return React.createElement(React.Fragment,null,
                React.createElement(RA,{label:'Appointments',locale:'en',name:'appointment',timeZoneLabel:'Tehran',slots,value:booking,onValueChange:setBooking,required:true}),
                React.createElement(RP,{label:'Password',locale:'en',name:'password',describedBy:'React-policy',value:password,onValueChange:setPassword}),
                React.createElement(RR,{value:password,policy:{minLength:4,requireNumber:true},descriptionId:'React-policy',locale:'en'}));
            }
            flushSync(()=>root.render(React.createElement(View)));
          } else if(framework==='Vue') {
            const booking=ref(null),password=ref(''),slots=ref(initial);
            window.updateBooking[framework]=v=>{booking.value=v;}; window.updateSlots[framework]=v=>{slots.value=v;};
            createApp({setup:()=>()=>[
              h(VA,{label:'Appointments',locale:'en',name:'appointment',timeZoneLabel:'Tehran',slots:slots.value,modelValue:booking.value,
                'onUpdate:modelValue':v=>{booking.value=v;},required:true}),
              h(VP,{label:'Password',locale:'en',name:'password',describedBy:'Vue-policy',modelValue:password.value,
                'onUpdate:modelValue':v=>{password.value=v;}}),
              h(VR,{value:password.value,policy:{minLength:4,requireNumber:true},descriptionId:'Vue-policy',locale:'en'}),
            ]}).mount(host);
          } else {
            const view=createComponent(AngularForm,{environmentInjector:app.injector,hostElement:host});
            app.attachView(view.hostView); app.tick();
            window.updateBooking[framework]=v=>{view.instance.booking.setValue(v);app.tick();};
            window.updateSlots[framework]=v=>{view.instance.slots=v;view.changeDetectorRef.markForCheck();app.tick();};
          }
        }
        await nextTick(); window.fixtureReady=true;
      })().catch(error=>{window.fixtureError=String(error.stack ?? error);});
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'),
      define: {'process.env.NODE_ENV': '"production"'}});
    await writeFile(join(dir, 'fixture.html'), '<!doctype html><html lang="en"><body style="background:var(--ui-page);color:var(--ui-text)"></body></html>');
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 640}}), errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(new URL('file:///' + join(dir, 'fixture.html').replaceAll('\\', '/')).href);
      for (const css of ['tokens', 'accessibility', 'password-input', 'availability-picker', 'password-requirements']) {
        await page.addStyleTag({content: (await readFile(resolve(`styles/${css}.css`), 'utf8')).replace(/^@import.*$/gm, '')});
      }
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.addScriptTag({path: createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
      await page.waitForFunction(() => (window as any).fixtureReady || (window as any).fixtureError);
      assert.equal(await page.evaluate(() => (window as any).fixtureError), undefined);
      for (const framework of ['React', 'Vue', 'Angular']) {
        const form = page.locator('#' + framework), radios = form.getByRole('radio');
        await expect(radios).toHaveCount(3);
        assert.equal(await form.locator('fieldset').evaluate(field => document.getElementById(field.getAttribute('aria-describedby')!)?.textContent?.trim()),
          'Time zone Tehran');
        await expect(radios.nth(1)).toBeDisabled();
        assert.equal(await form.evaluate(el => (el as HTMLFormElement).checkValidity()), false);
        await radios.nth(0).focus(); await page.keyboard.press('Space'); await page.keyboard.press('ArrowRight');
        await expect(radios.nth(2)).toBeChecked();
        assert.equal(await form.evaluate(el => new FormData(el as HTMLFormElement).get('appointment')), 'c');
        await page.evaluate(id => (window as any).updateSlots[id]([{id:'a',date:'2026-04-06',time:'09:00'}]), framework);
        await expect(form.getByText('The selected time is no longer available. Choose another time.')).toBeVisible();
        await radios.nth(0).check();
        await expect(form.getByText('The selected time is no longer available. Choose another time.')).toHaveCount(0);
        await page.evaluate(id => (window as any).updateSlots[id]([{id:'a',date:'2026-04-06',time:'09:00',disabled:true}]), framework);
        await expect(form.getByText('No times are available.')).toBeVisible();
        await page.evaluate(id => (window as any).updateSlots[id]([{id:'a',date:'2026-04-06',time:'09:00'}]), framework);
        await expect(form.getByText('No times are available.')).toHaveCount(0);
        const password = form.getByLabel('Password', {exact: true});
        await expect(password).toHaveAttribute('aria-describedby', framework + '-policy');
        await password.fill('ab3!'); await expect(form.getByText('2 of 2 requirements met.')).toBeVisible();
        assert.doesNotMatch(await form.locator('.bf-password-requirements').innerText(), /ab3!/);
        for (const theme of ['light', 'dark']) {
          await page.evaluate(theme => {document.documentElement.dataset.theme = theme;}, theme);
          const violations = await form.evaluate(async el => (await (window as any).axe.run(el, {
            runOnly: {type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']},
          })).violations.map((v: any) => ({id: v.id, nodes: v.nodes.map((n: any) => n.failureSummary)})));
          assert.deepEqual(violations, [], `${framework} ${theme}`);
          assert.ok(await form.evaluate(el => el.scrollWidth <= el.clientWidth + 1), `${framework} ${theme} overflow`);
        }
        await page.emulateMedia({forcedColors: 'active'}); await radios.nth(0).focus();
        await expect(radios.nth(0)).toBeFocused(); await page.emulateMedia({forcedColors: 'none'});
      }
      assert.deepEqual(errors, []);
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 10});}
});
