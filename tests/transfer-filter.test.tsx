import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {formatTransferCount, moveTransferItems, toggleTransferVisible, transferChecked, transferItems} from '../shared/fields/transfer-list';
import {browser} from './helpers/reference-browser';

const options = [{id: 'central', label: 'Central'}, {id: 'west', label: 'West'},
  {id: 'east', label: 'East'}, {id: 'closed', label: 'Closed', disabled: true}];

test('transfer operations respect visible items, disabled options and unloaded IDs', () => {
  const visible = transferItems(options, ['central', 'unloaded'], 'available', 'west');
  assert.deepEqual(visible.map(o => o.id), ['west']);
  assert.deepEqual(toggleTransferVisible(['east'], [...visible, options[3]]), ['east', 'west']);
  assert.deepEqual(transferChecked(['east', 'west', 'closed'], [...visible, options[3]]), ['west']);
  assert.deepEqual(moveTransferItems(options, ['central', 'unloaded'], ['west', 'closed'], 'available'),
    {value: ['central', 'unloaded', 'west'], count: 1});
  assert.deepEqual(moveTransferItems(options, ['central', 'unloaded'], ['central'], 'selected'), {value: ['unloaded'], count: 1});
  assert.ok(formatTransferCount(1000, 'invalid_locale'));
});

test('transfer lists and filter bars work with keyboard, focus and forms in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-transfer-filter-'));
  try {
    const {options: config} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({
      rootNames: [resolve('angular/fields/transfer-list.ts'), resolve('angular/feedback/filter-bar.ts')],
      options: {...config, compilationMode: 'full', rootDir: resolve('.'), outDir: dir},
    });
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {createApplication} from '@angular/platform-browser'; import {createComponent} from '@angular/core';
      import {BaftTransferListComponent} from ${JSON.stringify(join(dir, 'angular/fields/transfer-list.js'))};
      import {BaftFilterBarComponent} from ${JSON.stringify(join(dir, 'angular/feedback/filter-bar.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp, createVNode, ref, nextTick} from 'vue';
      import {BaftTransferList as RT} from './react/transfer-list'; import {BaftFilterBar as RF} from './react/filter-bar';
      import {BaftTransferList as VT} from './vue/transfer-list'; import {BaftFilterBar as VF} from './vue/filter-bar';
      const options = ${JSON.stringify(options)}, initial = [{id:'status',label:'Status',value:'Open'}, {id:'region',label:'Region',value:'West'}];
      window.changeTransferLocale = {};
      (async () => {
        const app = await createApplication();
        for (const framework of ['React','Vue','Angular']) {
          const form = document.createElement('form'); form.id=framework; form.dir='rtl';
          const transfer = document.createElement('div'), filters = document.createElement('div'); form.append(transfer,filters); document.body.append(form);
          if (framework === 'React') {
            function Demo() {
              const [value,setValue] = React.useState(['central']), [active,setActive] = React.useState(initial);
              const [locale,setLocale] = React.useState('en'); window.changeTransferLocale.React = setLocale;
              return React.createElement(React.Fragment,null,
                React.createElement(RT,{label:'Members',options,value,onChange:setValue,name:'members',locale}),
                React.createElement(RF,{label:'Active filters',filters:active,locale:'en',onRemove:id=>setActive(old=>old.filter(f=>f.id!==id)),onClear:()=>setActive([])}));
            }
            flushSync(()=>createRoot(transfer).render(React.createElement(Demo)));
          } else if (framework === 'Vue') {
            const value=ref(['central']), active=ref(initial), locale=ref('en');
            window.changeTransferLocale.Vue = value => locale.value = value;
            createApp({setup:()=>()=>[
              createVNode(VT,{label:'Members',options,modelValue:value.value,'onUpdate:modelValue':v=>{value.value=v;},name:'members',locale:locale.value}),
              createVNode(VF,{label:'Active filters',filters:active.value,locale:'en',onRemove:id=>{active.value=active.value.filter(f=>f.id!==id);},onClear:()=>{active.value=[];}}),
            ]}).mount(transfer);
          } else {
            const t=createComponent(BaftTransferListComponent,{environmentInjector:app.injector,hostElement:transfer});
            t.setInput('label','Members'); t.setInput('options',options); t.setInput('locale','en'); t.setInput('name','members'); t.instance.writeValue(['central']);
            window.changeTransferLocale.Angular = value => {t.setInput('locale',value); app.tick();};
            const f=createComponent(BaftFilterBarComponent,{environmentInjector:app.injector,hostElement:filters});
            let active=initial; f.setInput('label','Active filters'); f.setInput('locale','en'); f.setInput('filters',active);
            f.instance.remove.subscribe(id=>{active=active.filter(x=>x.id!==id);f.setInput('filters',active);app.tick();});
            f.instance.clear.subscribe(()=>{active=[];f.setInput('filters',active);app.tick();});
            app.attachView(t.hostView); app.attachView(f.hostView); app.tick();
          }
        }
        await nextTick(); window.fixtureReady=true;
      })().catch(error=>{window.fixtureError=String(error.stack??error);});
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'),
      define: {'process.env.NODE_ENV': '"production"'}});
    await writeFile(join(dir, 'fixture.html'), '<!doctype html><html lang="en"><body></body></html>');
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 640}});
      const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
      await page.goto(new URL('file:///' + join(dir, 'fixture.html').replaceAll('\\', '/')).href);
      for (const css of ['tokens', 'transfer-list', 'filter-bar', 'accessibility']) {
        await page.addStyleTag({content: await readFile(resolve(`styles/${css}.css`), 'utf8')});
      }
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.addScriptTag({path: createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
      await page.waitForFunction(() => (window as any).fixtureReady || (window as any).fixtureError);
      assert.equal(await page.evaluate(() => (window as any).fixtureError ?? ''), '');
      for (const framework of ['React', 'Vue', 'Angular']) {
        const form = page.locator('#' + framework), available = form.getByRole('region', {name: 'Available'});
        const padding = await available.locator('.bf-transfer__list').evaluate(el => parseFloat(getComputedStyle(el).scrollPaddingBlockStart));
        assert.ok(padding >= 6, framework + ' leaves room for the keyboard focus ring when scrolling');
        const selected = form.getByRole('region', {name: 'Selected'});
        const search = available.getByRole('searchbox'), add = form.getByRole('button', {name: 'Add checked items'});
        const list = available.getByRole('list', {name: 'Available'});
        await list.evaluate(el => {el.style.minBlockSize = '0'; el.style.maxBlockSize = '40px';});
        await list.focus(); await list.press('ArrowDown');
        await expect.poll(() => list.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
        await list.evaluate(el => {el.style.removeProperty('min-block-size'); el.style.removeProperty('max-block-size');});
        await expect(available.getByRole('checkbox', {name: 'Closed'})).toBeDisabled();
        await search.fill('West'); await available.getByRole('checkbox', {name: 'West'}).check();
        const issues = await form.locator('.bf-transfer, .bf-filter-bar').evaluateAll(async elements => {
          const axe = (window as any).axe;
          const issues: string[] = [];
          for (const element of elements) issues.push(...(await axe.run(element)).violations.map((v: any) => v.id));
          return issues;
        });
        assert.deepEqual(issues, [], framework);
        await search.fill('East'); await available.getByRole('checkbox', {name: 'East'}).check();
        await expect(add).toBeEnabled(); await add.press('Enter'); await expect(search).toBeFocused();
        const status = form.locator('.bf-transfer__status');
        await expect(status).toHaveText('1 item moved.');
        const notice = await status.locator('span').elementHandle();
        assert.ok(notice);
        assert.deepEqual(await form.evaluate(el => new FormData(el as HTMLFormElement).getAll('members')), ['central', 'east']);
        await search.fill(''); await expect(available.getByRole('checkbox', {name: 'West'})).toBeChecked();
        await add.click(); await expect(search).toBeFocused();
        await expect(status).toHaveText('1 item moved.');
        await expect.poll(() => notice.evaluate(el => el.isConnected)).toBe(false);
        await page.evaluate(framework => (window as any).changeTransferLocale[framework]('fa'), framework);
        await expect(status).toHaveText('۱ مورد جابه‌جا شد.');
        await page.evaluate(framework => (window as any).changeTransferLocale[framework]('en'), framework);
        await expect(status).toHaveText('1 item moved.');
        await selected.getByRole('button', {name: 'Select visible items'}).click();
        await form.getByRole('button', {name: 'Remove checked items'}).click();
        await expect(selected.getByRole('searchbox')).toBeFocused();
        await expect(form.locator('.bf-transfer__status')).toHaveText('3 items moved.');
        assert.deepEqual(await form.evaluate(el => new FormData(el as HTMLFormElement).getAll('members')), []);
        const bar = form.getByRole('region', {name: 'Active filters'});
        await bar.getByRole('button', {name: 'Remove filter Status: Open'}).press('Enter');
        await expect(bar.getByRole('button', {name: 'Remove filter Region: West'})).toBeFocused();
        await bar.getByRole('button', {name: 'Clear all filters'}).press('Enter');
        await expect(bar).toBeFocused(); await expect(bar).toContainText('No active filters');
        const violations = await bar.evaluate(async el => (await (window as any).axe.run(el)).violations);
        assert.deepEqual(violations.map((v: any) => v.id), [], framework);
      }
      assert.deepEqual(errors, []);
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true});}
});
