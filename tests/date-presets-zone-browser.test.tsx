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

test('date presets and time zones support native forms, events and keyboard in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-presets-zone-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/date-range-presets.ts'), resolve('angular/time-zone-picker.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {Component, createComponent} from '@angular/core';
      import {FormControl, ReactiveFormsModule} from '@angular/forms'; import {createApplication} from '@angular/platform-browser';
      import {BaftDateRangePresetsComponent as AD} from ${JSON.stringify(join(dir, 'angular/date-range-presets.js'))};
      import {BaftTimeZonePickerComponent as AZ} from ${JSON.stringify(join(dir, 'angular/time-zone-picker.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp, h, ref, nextTick} from 'vue';
      import {BaftDateRangePresets as RD, BaftTimeZonePicker as RZ} from './react';
      import {BaftDateRangePresets as VD, BaftTimeZonePicker as VZ} from './vue';
      const zones=['UTC','Asia/Tehran','America/New_York'], reference=Date.UTC(2026,0,1);
      const AngularForm=Component({standalone:true,imports:[ReactiveFormsModule,AD,AZ],
        template:'<baft-date-range-presets label="Period" today="2024-03-01" calendar="gregorian" locale="en" name="period" [presets]="presets" [formControl]="period" (rangeChange)="range($event)" />' +
          '<baft-time-zone-picker label="Zone" locale="en" name="zone" required [timeZones]="zones" [referenceTime]="reference" [formControl]="zone" />'})(class {
          presets=['today','last-7-days','previous-month']; zones=zones; reference=reference;
          period=new FormControl(null); zone=new FormControl(null); range(value){window.ranges.Angular=value;}
        });
      (async () => {
        const app=await createApplication(); window.ranges={}; window.setZone={};
        for(const framework of ['React','Vue','Angular']) {
          const form=document.createElement('form'); form.id=framework; form.dir='ltr'; document.body.append(form);
          const host=document.createElement('div'); form.append(host);
          if(framework==='React') {
            const root=createRoot(host);
            function View() {const [period,setPeriod]=React.useState(null),[zone,setZone]=React.useState(null);
              window.setZone[framework]=v=>flushSync(()=>setZone(v));
              return React.createElement(React.Fragment,null,
                React.createElement(RD,{label:'Period',today:'2024-03-01',calendar:'gregorian',locale:'en',name:'period',
                  presets:['today','last-7-days','previous-month'],value:period,onValueChange:(id,range)=>{setPeriod(id);window.ranges[framework]=range;}}),
                React.createElement(RZ,{label:'Zone',locale:'en',name:'zone',timeZones:zones,referenceTime:reference,
                  value:zone,onValueChange:setZone,required:true}));}
            flushSync(()=>root.render(React.createElement(View)));
          } else if(framework==='Vue') {
            const period=ref(null), zone=ref(null); window.setZone[framework]=v=>{zone.value=v;};
            createApp({setup:()=>()=>[
              h(VD,{label:'Period',today:'2024-03-01',calendar:'gregorian',locale:'en',name:'period',
                presets:['today','last-7-days','previous-month'],modelValue:period.value,
                'onUpdate:modelValue':v=>{period.value=v;},onRangeChange:v=>{window.ranges[framework]=v;}}),
              h(VZ,{label:'Zone',locale:'en',name:'zone',timeZones:zones,referenceTime:reference,required:true,
                modelValue:zone.value,'onUpdate:modelValue':v=>{zone.value=v;}}),
            ]}).mount(host);
          } else {
            const view=createComponent(AngularForm,{environmentInjector:app.injector,hostElement:host});
            app.attachView(view.hostView); app.tick(); window.setZone[framework]=v=>{view.instance.zone.setValue(v);app.tick();};
          }
        }
        await nextTick(); window.fixtureReady=true;
      })().catch(error=>{window.fixtureError=String(error.stack ?? error);});
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'), define: {'process.env.NODE_ENV': '"production"'}});
    await writeFile(join(dir, 'fixture.html'), '<!doctype html><html lang="en"><body style="background:var(--ui-page);color:var(--ui-text)"></body></html>');
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 640}}), errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(new URL('file:///' + join(dir, 'fixture.html').replaceAll('\\', '/')).href);
      for (const css of ['tokens', 'accessibility', 'date-range-presets', 'time-zone-picker']) {
        await page.addStyleTag({content: (await readFile(resolve(`styles/${css}.css`), 'utf8')).replace(/^@import.*$/gm, '')});
      }
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.addScriptTag({path: createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
      await page.waitForFunction(() => (window as any).fixtureReady || (window as any).fixtureError);
      assert.equal(await page.evaluate(() => (window as any).fixtureError), undefined);
      for (const framework of ['React', 'Vue', 'Angular']) {
        const form = page.locator('#' + framework), radios = form.getByRole('radio'), zone = form.getByRole('combobox', {name: 'Zone'});
        await expect(radios).toHaveCount(3);
        await radios.nth(0).focus(); await page.keyboard.press('Space'); await page.keyboard.press('ArrowRight');
        await expect(radios.nth(1)).toBeChecked();
        assert.deepEqual(await page.evaluate(id => (window as any).ranges[id], framework), {from: '2024-02-24', to: '2024-03-01'});
        assert.equal(await form.evaluate(el => (el as HTMLFormElement).checkValidity()), false);
        await zone.selectOption('Asia/Tehran');
        assert.deepEqual(await form.evaluate(el => [...new FormData(el as HTMLFormElement).entries()]), [['period', 'last-7-days'], ['zone', 'Asia/Tehran']]);
        await page.evaluate(id => (window as any).setZone[id]('missing'), framework);
        await expect(form.getByText('The selected time zone is no longer available.')).toBeVisible();
        await zone.selectOption('UTC');
        await expect(form.getByText('The selected time zone is no longer available.')).toHaveCount(0);
        for (const theme of ['light', 'dark']) {
          await page.evaluate(({theme, id}) => {document.documentElement.dataset.theme = theme; document.getElementById(id)!.dir = 'rtl';}, {theme, id: framework});
          const violations = await form.evaluate(async el => (await (window as any).axe.run(el, {
            runOnly: {type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']},
          })).violations.map((v: any) => ({id: v.id, nodes: v.nodes.map((n: any) => n.failureSummary)})));
          assert.deepEqual(violations, [], `${framework} ${theme}`);
          assert.ok(await form.evaluate(el => el.scrollWidth <= el.clientWidth + 1), `${framework} ${theme} overflow`);
        }
        await page.emulateMedia({forcedColors: 'active'}); await radios.nth(1).focus();
        await expect(radios.nth(1)).toBeFocused(); await page.emulateMedia({forcedColors: 'none'});
      }
      assert.deepEqual(errors, []);
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 10});}
});
