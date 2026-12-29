import assert from 'node:assert/strict';
import {writeFile, mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {build} from 'esbuild';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {browser, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('CRUD wizards keep their step identity through conditional changes in all adapters',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-crud-wizard-'));
    try {
      const {options} = readConfiguration(resolve('angular/tsconfig.json'));
      const {diagnostics} = performCompilation({rootNames: [resolve('angular/crud/form.component.ts')],
        options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics(diagnostics), '');
      await build({stdin: {resolveDir: process.cwd(), loader: 'tsx', contents: `
        import '@angular/compiler';
        import {createApplication} from '@angular/platform-browser';
        import {createComponent} from '@angular/core';
        import {CrudWizardComponent} from ${JSON.stringify(join(dir, 'angular/crud/form.component.js'))};
        import React from 'react';
        import {createRoot} from 'react-dom/client';
        import {flushSync} from 'react-dom';
        import {CrudWizard as ReactWizard} from './react/crud';
        import {createApp, h, nextTick, shallowRef} from 'vue';
        import {CrudWizard as VueWizard} from './vue/data/crud';

        const fields = [
          {key:'finish', step:50, stepTitle:'Finish', required:true, dependsOn:'showFinish', dependsValue:true},
          {key:'middle', step:30, stepTitle:'Middle', required:true, dependsOn:'showMiddle', dependsValue:true},
          {key:'first', stepTitle:'First', dependsOn:'showFirst', dependsValue:true},
        ];
        const host = document.querySelector('main');
        const q = s => host.querySelector(s);
        const button = text => [...host.querySelectorAll('button')].find(b => b.textContent.trim() === text);
        const mountReact = onSave => {
          const root = createRoot(host);
          return {update: state => flushSync(() => root.render(<ReactWizard {...state} onSave={onSave} onValuesChange={() => {}} />)),
            sync: () => flushSync(() => {}), destroy: () => root.unmount()};
        };
        const mountAngular = async onSave => {
          const app = await createApplication();
          const element = host.appendChild(document.createElement('baft-crud-wizard'));
          const ref = createComponent(CrudWizardComponent, {hostElement: element, environmentInjector: app.injector});
          ref.instance.saved.subscribe(onSave);
          app.attachView(ref.hostView);
          return {update: state => { for (const [k,v] of Object.entries(state)) ref.setInput(k,v); app.tick(); },
            draft: () => ref.instance.draft(),
            sync: () => app.tick(), destroy: () => { app.destroy(); element.remove(); }};
        };
        const mountVue = onSave => {
          const state = shallowRef({fields: [], values: {}});
          const app = createApp({render: () => h(VueWizard, {...state.value, onSave})});
          app.mount(host);
          return {update: value => { state.value = value; return nextTick(); }, sync: nextTick, destroy: () => app.unmount()};
        };
        (async () => {
          for (const mount of [mountReact, mountAngular, mountVue]) {
            const check = (ok, message) => { if (!ok) throw Error(mount.name + ': ' + message); };
            const saved = [], wizard = await mount(value => saved.push(value));
            let values = {id:42, showFirst:true, showMiddle:true, showFinish:true};
            let currentFields = fields, busy = false;
            const update = (patch = {}) => wizard.update({fields: currentFields, values: values = {...values, ...patch}, busy});
            const submit = async text => { const el = button(text); check(el, 'missing ' + text); el.click(); await wizard.sync(); };
            const step = (index, total, title) => {
              const actual = q('[aria-live]').textContent.trim().replace(/:$/, '');
              check(actual === ('Step ' + index + ' of ' + total + (title ? ': ' + title : '')), 'unexpected active step: ' + actual);
            };
            await update();
            step(1,3,'First');
            await submit('Next');
            step(2,3,'Middle');
            check(document.activeElement === q('[aria-live]'), 'Next focuses the new step');
            await submit('Next');
            check(q('[role=alert], .baft-crud-field-error')?.textContent === 'Required', 'Next validates the current step');
            const summary = q('.baft-crud-error-summary');
            check(summary && document.activeElement === summary, 'invalid submission focuses the summary');
            summary.querySelector('button').click(); await wizard.sync();
            check(document.activeElement === q('[aria-invalid="true"]'), 'summary action focuses the invalid field');
            await update({showFirst:false});
            step(1,2,'Middle');
            check(q('[role=alert], .baft-crud-field-error') && !button('Back'), 'same step retains its validation and recomputes Back');
            await update({showFirst:true});
            step(2,3,'Middle');
            await update({showMiddle:false});
            step(2,2,'Finish');
            check(!q('[role=alert], .baft-crud-field-error'), 'automatic fallback clears errors from the hidden step');
            await update({showMiddle:true, finish:'Done'});
            step(3,3,'Finish');
            await submit('Save');
            step(2,3,'Middle');
            check(q('[role=alert], .baft-crud-field-error') && !saved.length, 'Save returns to the first invalid visible step');
            await submit('Back');
            step(1,3,'First');
            check(document.activeElement === q('[aria-live]'), 'Back focuses the previous step');
            check(!q('[role=alert], .baft-crud-field-error'), 'Back clears validation feedback');
            await update({middle:'Ready'});
            await submit('Next');
            await submit('Next');
            currentFields = fields.filter(f => f.key !== 'finish');
            await update();
            step(2,2,'Middle');
            currentFields = fields;
            await update();
            step(2,3,'Middle');
            await update({showFinish:false});
            step(2,2,'Middle');
            busy = true;
            await update();
            check(button('Save').disabled, 'busy disables Save');
            q('form').dispatchEvent(new Event('submit', {bubbles:true, cancelable:true}));
            await wizard.sync();
            check(!saved.length, 'busy blocks direct submission');
            busy = false;
            await update();
            await submit('Save');
            check(saved.length === 1 && saved[0].id === 42 && saved[0].middle === 'Ready' && saved[0].finish === 'Done',
              'Save preserves the full draft, including hidden fields and extra record data');
            await update({showFirst:false, showMiddle:false});
            step(1,1);
            check(button('Save') && !q('fieldset input'), 'empty wizard keeps a single save page');
            await update({showFirst:true, showMiddle:true});
            step(1,2,'First');
            wizard.destroy();
          }
          // Without a valuesChange binding the host has not accepted an edit.
          // A replacement input, including a reset, must also override pending edits.
          const controlled = await mountAngular(() => { throw Error('unexpected save'); });
          controlled.update({fields: [{key:'name', required:true}], values:{name:'Original'}});
          const edit = value => {
            const input = q('input');
            input.value = value;
            input.dispatchEvent(new Event('input', {bubbles:true}));
          };
          edit('Ignored');
          controlled.sync();
          if (controlled.draft().name !== 'Original') throw Error('Angular retained a rejected edit');
          edit('Pending');
          controlled.update({values: {name:'Normalized'}});
          if (controlled.draft().name !== 'Normalized' || q('input').value !== 'Normalized') throw Error('Angular ignored the host replacement');
          edit('Pending');
          controlled.update({values: {}});
          if (controlled.draft().name !== null || q('input').value !== '') throw Error('Angular ignored the host reset');
          controlled.destroy();
          document.querySelector('output').textContent = 'PASSED';
        })().catch(error => document.querySelector('output').textContent = error.stack);
      `}, nodePaths: [resolve('node_modules')], bundle: true, outfile: join(dir, 'app.js'),
        define: {'process.env.NODE_ENV': '"production"'}});
      const path = join(dir, 'index.html');
      await writeFile(path, '<!doctype html><meta charset="utf-8"><main></main><output></output><script src="app.js"></script>');
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Page.navigate', {url: pathToFileURL(path).href});
        assert.equal(await waitFor('wizard results', async () =>
          await evaluate("document.querySelector('output')?.textContent") || undefined), 'PASSED');
      });
    } finally {
      await rm(dir, {recursive: true, force: true, maxRetries: 10, retryDelay: 100});
    }
  });
