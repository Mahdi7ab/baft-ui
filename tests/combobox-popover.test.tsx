import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {comboboxMove, comboboxOptions} from '../shared/fields/combobox';
import {browser} from './helpers/reference-browser';

const options = [{id: '1', label: 'Central'}, {id: '2', label: 'Closed', disabled: true},
  {id: '3', label: 'کیان'}, {id: '4', label: 'West'}];

test('combobox filters Persian variants and skips disabled options at the boundaries', () => {
  assert.deepEqual(comboboxOptions(options, 'كيان').map(o => o.id), ['3']);
  assert.deepEqual(comboboxOptions(options, 'no match'), []);
  assert.equal(comboboxOptions(options, 'remote query', false), options);
  assert.equal(comboboxMove(options, null, 1), '1');
  assert.equal(comboboxMove(options, '1', 1), '3');
  assert.equal(comboboxMove(options, null, -1), '4');
  assert.equal(comboboxMove(options, '4', 1), '4');
  assert.equal(comboboxMove([options[1]], null, 1), null);
});

test('combobox and nonmodal popover support keyboard, focus, forms and dismissal in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-combobox-popover-'));
  try {
    const {options: config} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({
      rootNames: [resolve('angular/fields/combobox.ts'), resolve('angular/feedback/popover.ts')],
      options: {...config, compilationMode: 'full', rootDir: resolve('.'), outDir: dir},
    });
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {createApplication} from '@angular/platform-browser'; import {createComponent} from '@angular/core';
      import {BaftComboboxComponent} from ${JSON.stringify(join(dir, 'angular/fields/combobox.js'))};
      import {BaftPopoverComponent} from ${JSON.stringify(join(dir, 'angular/feedback/popover.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp, createVNode, h, ref, nextTick} from 'vue';
      import {BaftCombobox as RC} from './react/combobox'; import {BaftPopover as RP} from './react/popover';
      import {BaftCombobox as VC} from './vue/combobox'; import {BaftPopover as VP} from './vue/popover';
      const options = ${JSON.stringify(options)};
      const state = window.fixtureState = {};
      (async () => {
        const app = await createApplication();
        for (const framework of ['React','Vue','Angular']) {
          const form = document.createElement('form'); form.id = framework; form.dir = 'rtl';
          const combo = document.createElement('div'), pop = document.createElement('div'), outside = document.createElement('button');
          outside.type = 'button'; outside.textContent = 'Outside'; form.append(combo,pop,outside); document.body.append(form);
          const events = state[framework] = {values:[], selected:[], open:[]};
          if (framework === 'React') {
            const root = createRoot(combo);
            function Combo() {const [value,set] = React.useState(''); return React.createElement(RC,{label:'Destination',options,locale:'en',
              name:'destination',value,onValueChange:v=>{events.values.push(v);set(v);},onSelect:o=>events.selected.push(o.id)});}
            flushSync(()=>root.render(React.createElement(Combo)));
            flushSync(()=>createRoot(pop).render(React.createElement(RP,{triggerLabel:'Details',title:'Delivery window',locale:'en',
              onOpenChange:v=>events.open.push(v)},React.createElement('button',{type:'button'},'Action'))));
          } else if (framework === 'Vue') {
            const value=ref('');
            createApp({setup:()=>()=>createVNode(VC,{label:'Destination',options,locale:'en',name:'destination',modelValue:value.value,
              'onUpdate:modelValue':v=>{events.values.push(v);value.value=v;},onSelect:o=>events.selected.push(o.id)})}).mount(combo);
            createApp({setup:()=>()=>createVNode(VP,{triggerLabel:'Details',title:'Delivery window',locale:'en',
              onOpenChange:v=>events.open.push(v)},{default:()=>h('button',{type:'button'},'Action')})}).mount(pop);
          } else {
            const c=createComponent(BaftComboboxComponent,{environmentInjector:app.injector,hostElement:combo});
            c.setInput('fieldId','angular-destination'); c.setInput('label','Destination'); c.setInput('options',options);
            c.setInput('locale','en'); c.setInput('name','destination'); c.instance.registerOnChange(v=>events.values.push(v));
            c.instance.selected.subscribe(o=>events.selected.push(o.id)); app.attachView(c.hostView);
            const action=document.createElement('button'); action.type='button'; action.textContent='Action';
            const p=createComponent(BaftPopoverComponent,{environmentInjector:app.injector,hostElement:pop,projectableNodes:[[action]]});
            p.setInput('panelId','angular-popover'); p.setInput('triggerLabel','Details'); p.setInput('title','Delivery window');
            p.setInput('locale','en'); p.instance.openChange.subscribe(v=>events.open.push(v)); app.attachView(p.hostView); app.tick();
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
      for (const css of ['tokens', 'combobox', 'popover', 'accessibility']) {
        await page.addStyleTag({content: await readFile(resolve(`styles/${css}.css`), 'utf8')});
      }
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.addScriptTag({path: createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
      await page.waitForFunction(() => (window as any).fixtureReady || (window as any).fixtureError);
      assert.equal(await page.evaluate(() => (window as any).fixtureError ?? ''), '');
      for (const framework of ['React', 'Vue', 'Angular']) {
        const form = page.locator('#' + framework), input = form.getByRole('combobox', {name: 'Destination'});
        await input.focus();
        await expect(input).toHaveAttribute('aria-expanded', 'true');
        const shortcuts = await input.evaluate(el => [
          {key: 'ArrowDown', shiftKey: true}, {key: 'ArrowUp', shiftKey: true},
          {key: 'ArrowDown', isComposing: true}, {key: 'ArrowDown', ctrlKey: true},
        ].map(options => ({allowed: el.dispatchEvent(new KeyboardEvent('keydown', {...options, bubbles: true, cancelable: true})),
          active: el.getAttribute('aria-activedescendant')})));
        assert.deepEqual(shortcuts, Array.from({length: 4}, () => ({allowed: true, active: null})), framework);
        await input.press('ArrowDown');
        await expect(form.getByRole('option', {name: 'Central'})).toHaveAttribute('aria-selected', 'true');
        await input.press('ArrowDown');
        await expect(form.getByRole('option', {name: 'کیان'})).toHaveAttribute('aria-selected', 'true');
        await input.press('Enter');
        await expect(input).toHaveValue('کیان');
        await expect(input).toHaveAttribute('aria-expanded', 'false');
        await expect(input).toBeFocused();
        assert.equal(await form.evaluate(el => new FormData(el as HTMLFormElement).get('destination')), 'کیان');
        await input.click();
        await expect(form.getByRole('option')).toHaveCount(4);
        await input.press('Escape');
        await input.fill('كيان');
        await expect(form.getByRole('option')).toHaveCount(1);
        await input.press('Escape');
        await expect(input).toHaveAttribute('aria-expanded', 'false');
        await input.fill('unknown');
        await expect(form.getByRole('status')).toHaveText('No suggestions found');
        await input.fill('');
        await form.getByRole('option', {name: 'West'}).click();
        await expect(input).toHaveValue('West');
        const trigger = form.getByRole('button', {name: 'Details'});
        await trigger.press('Enter');
        const panel = page.getByRole('dialog', {name: 'Delivery window'});
        await expect(panel).toBeVisible();
        await expect(panel).toBeFocused();
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
        const box = await panel.boundingBox();
        assert.ok(box && box.x >= 0 && box.x + box.width <= 320 && box.y >= 0 && box.y + box.height <= 640, framework);
        const violations = await page.evaluate(async () => (await (window as any).axe.run(document.querySelector('[role=dialog]:not([hidden])'))).violations);
        assert.deepEqual(violations.map((v: any) => v.id), [], framework);
        await page.keyboard.press('Escape');
        await expect(panel).toHaveCount(0);
        await expect(trigger).toBeFocused();
        await trigger.click();
        await expect(panel).toBeVisible();
        await panel.getByRole('button', {name: 'Close'}).click();
        await expect(trigger).toBeFocused();
        await trigger.click();
        await form.getByRole('button', {name: 'Outside'}).focus();
        await expect(panel).toHaveCount(0);
        await expect(form.getByRole('button', {name: 'Outside'})).toBeFocused();
        assert.deepEqual(await page.evaluate(key => (window as any).fixtureState[key].selected, framework), ['3', '4']);
        assert.deepEqual(await page.evaluate(key => (window as any).fixtureState[key].open, framework), [true, false, true, false, true, false]);
      }
      assert.deepEqual(errors, []);
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true});}
});
