import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('action menus and inline editing support keyboard, validation and async saves in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-action-inline-'));
  try {
    const {options: config} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({
      rootNames: [resolve('angular/navigation/action-menu.ts'), resolve('angular/fields/inline-edit.ts')],
      options: {...config, compilationMode: 'full', rootDir: resolve('.'), outDir: dir},
    });
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {createApplication} from '@angular/platform-browser'; import {createComponent} from '@angular/core';
      import {BaftActionMenuComponent} from ${JSON.stringify(join(dir, 'angular/navigation/action-menu.js'))};
      import {BaftInlineEditComponent} from ${JSON.stringify(join(dir, 'angular/fields/inline-edit.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp, createVNode, ref, nextTick} from 'vue';
      import {BaftActionMenu as RM} from './react/action-menu'; import {BaftInlineEdit as RI} from './react/inline-edit';
      import {BaftActionMenu as VM} from './vue/action-menu'; import {BaftInlineEdit as VI} from './vue/inline-edit';
      const actions=[{id:'view',label:'View details'},{id:'rename',label:'Rename'},
        {id:'archive',label:'Archive',disabled:true},{id:'delete',label:'Delete',danger:true}];
      const saveValue=async value=>{
        if(value==='hold') await new Promise((resolve,reject)=>{window.finishSave=success=>success?resolve():reject(Error('offline'));});
        else await new Promise(resolve=>setTimeout(resolve,30));
        if(value==='bad')throw Error('offline');
      };
      (async()=>{
        const app=await createApplication(); window.submitted=0;
        for(const framework of ['React','Vue','Angular']){
          const form=document.createElement('form');form.id=framework;form.dir='rtl';
          form.addEventListener('submit',e=>{e.preventDefault();window.submitted++;});
          const host=document.createElement('div');form.append(host);document.body.append(form);
          if(framework==='React'){
            function Demo(){
              const [value,setValue]=React.useState('Original'),[action,setAction]=React.useState('');
              return React.createElement(React.Fragment,null,
                React.createElement(RM,{label:'Actions',actions,onAction:setAction}),
                React.createElement(RI,{label:'Name',value,onSave:async next=>{await saveValue(next);setValue(next);},required:true,locale:'en'}),
                React.createElement('output',null,action));
            }
            flushSync(()=>createRoot(host).render(React.createElement(Demo)));
          }else if(framework==='Vue'){
            const value=ref('Original'),action=ref('');
            createApp({setup:()=>()=>[
              createVNode(VM,{label:'Actions',actions,onAction:id=>action.value=id}),
              createVNode(VI,{label:'Name',value:value.value,save:async next=>{await saveValue(next);value.value=next;},required:true,locale:'en'}),
              createVNode('output',null,action.value),
            ]}).mount(host);
          }else{
            const menuHost=document.createElement('div'),editHost=document.createElement('div'),output=document.createElement('output');
            host.append(menuHost,editHost,output);
            const m=createComponent(BaftActionMenuComponent,{environmentInjector:app.injector,hostElement:menuHost});
            m.setInput('panelId','angular-menu');m.setInput('label','Actions');m.setInput('actions',actions);
            m.instance.action.subscribe(id=>{output.textContent=id;});
            const e=createComponent(BaftInlineEditComponent,{environmentInjector:app.injector,hostElement:editHost});
            e.setInput('fieldId','angular-inline');e.setInput('label','Name');e.setInput('value','Original');e.setInput('required',true);e.setInput('locale','en');
            e.setInput('save',async next=>{await saveValue(next);e.setInput('value',next);app.tick();});
            app.attachView(m.hostView);app.attachView(e.hostView);app.tick();
          }
        }
        await nextTick();window.fixtureReady=true;
      })().catch(error=>{window.fixtureError=String(error.stack??error);});
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'),
      define: {'process.env.NODE_ENV': '"production"'}});
    await writeFile(join(dir, 'fixture.html'), '<!doctype html><html lang="en"><body></body></html>');
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 640}});
      const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
      await page.goto(new URL('file:///' + join(dir, 'fixture.html').replaceAll('\\', '/')).href);
      for (const css of ['tokens', 'action-menu', 'inline-edit', 'accessibility']) {
        await page.addStyleTag({content: await readFile(resolve(`styles/${css}.css`), 'utf8')});
      }
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.addScriptTag({path: createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
      await page.waitForFunction(() => (window as any).fixtureReady || (window as any).fixtureError);
      assert.equal(await page.evaluate(() => (window as any).fixtureError ?? ''), '');
      async function violations() {
        return page.locator('.bf-action-menu, .bf-inline-edit').evaluateAll(async elements => {
          const result: string[] = [];
          for (const element of elements) result.push(...(await (window as any).axe.run(element)).violations.map((v: any) => v.id));
          return result;
        });
      }
      for (const framework of ['React', 'Vue', 'Angular']) {
        const form = page.locator('#' + framework), trigger = form.getByRole('button', {name: 'Actions'});
        const item = (name: string) => form.getByRole('menuitem', {name});
        await trigger.press('ArrowUp');
        await expect(item('Delete')).toBeFocused();
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
        await expect(item('Archive')).toBeDisabled();
        await page.keyboard.press('ArrowDown'); await expect(item('View details')).toBeFocused();
        await page.keyboard.press('End'); await expect(item('Delete')).toBeFocused();
        await page.keyboard.press('Home'); await expect(item('View details')).toBeFocused();
        await page.keyboard.press('r'); await expect(item('Rename')).toBeFocused();
        await page.keyboard.press('ArrowDown'); await expect(item('Delete')).toBeFocused();
        assert.deepEqual(await violations(), [], framework + ' open menu');
        await page.keyboard.press('Escape'); await expect(trigger).toBeFocused();
        await expect(trigger).toHaveAttribute('aria-expanded', 'false');
        await trigger.press('Enter'); await item('Rename').press('Enter');
        await expect(form.locator('output')).toHaveText('rename'); await expect(trigger).toBeFocused();
        await trigger.press('ArrowDown');
        await page.keyboard.press('Tab');
        const edit = form.getByRole('button', {name: 'Edit Name'});
        await expect(edit).toBeFocused();
        await edit.press('Enter');
        const input = form.getByRole('textbox', {name: 'Name'});
        await expect(input).toBeFocused(); await expect(input).toHaveValue('Original');
        await input.fill(''); await input.press('Enter');
        await expect(form.getByRole('alert')).toHaveText('Enter a value.');
        await expect(input).toHaveAttribute('aria-invalid', 'true');
        await input.fill('bad'); await input.press('Enter');
        await expect(form.getByRole('alert')).toHaveText('Could not save. Try again.');
        await expect(input).toHaveValue('bad');
        assert.deepEqual(await violations(), [], framework + ' edit error');
        await input.fill('Updated'); await input.press('Enter');
        await expect(edit).toBeFocused(); await expect(form.locator('.bf-inline-edit__value')).toHaveText('Updated');
        await edit.press('Space'); await input.fill('Discard'); await input.press('Escape');
        await expect(edit).toBeFocused(); await expect(form.locator('.bf-inline-edit__value')).toHaveText('Updated');
        await edit.press('Enter'); await input.fill('hold'); await input.press('Enter');
        const editor = form.locator('[data-inline-editor]'), status = form.locator('[data-inline-status]');
        const save = form.getByRole('button', {name: 'Save'}), cancel = form.getByRole('button', {name: 'Cancel'});
        await expect(editor).toHaveAttribute('aria-busy', 'true');
        await expect(status).toHaveText('Saving…');
        assert.equal(await status.evaluate(el => !!el.closest('[aria-busy=true]')), false, framework + ' announces while busy');
        await expect(input).toHaveAttribute('readonly', '');
        for (const button of [save, cancel]) {
          await expect(button).toHaveAttribute('aria-disabled', 'true');
          await expect(button).toHaveAttribute('tabindex', '-1');
          await button.hover(); await expect(button).toHaveCSS('cursor', 'not-allowed');
        }
        await input.focus(); await page.evaluate(() => (window as any).finishSave(false));
        await expect(form.getByRole('alert')).toHaveText('Could not save. Try again.');
        await expect(input).toBeFocused(); await expect(input).toHaveValue('hold');
        await expect(save).not.toHaveAttribute('aria-disabled'); await expect(status).toBeEmpty();
        await input.press('Enter'); await expect(status).toHaveText('Saving…');
        await expect(form.getByRole('alert')).toBeHidden();
        await page.evaluate(() => (window as any).finishSave(true));
        await expect(edit).toBeFocused(); await expect(form.locator('.bf-inline-edit__value')).toHaveText('hold');
      }
      assert.equal(await page.evaluate(() => (window as any).submitted), 0);
      assert.deepEqual(errors, []);
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true});}
});
