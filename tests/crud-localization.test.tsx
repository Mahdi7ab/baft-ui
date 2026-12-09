import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('CRUD form and wizard localize display copy without changing validation or the draft in all adapters',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-crud-localization-'));
    try {
      const {options} = readConfiguration(resolve('angular/tsconfig.json'));
      const {diagnostics} = performCompilation({rootNames: [resolve('angular/crud/form.component.ts')],
        options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics(diagnostics), '');
      await build({stdin: {resolveDir: process.cwd(), loader: 'tsx', contents: `
        import '@angular/compiler';
        import {createApplication} from '@angular/platform-browser';
        import {createComponent} from '@angular/core';
        import {CrudSimpleFormComponent, CrudWizardComponent} from ${JSON.stringify(join(dir, 'angular/crud/form.component.js'))};
        import React from 'react';
        import {createRoot} from 'react-dom/client';
        import {flushSync} from 'react-dom';
        import {CrudSimpleForm as ReactForm, CrudWizard as ReactWizard, crudFormMessagesFa} from './react';
        import {createApp, h, nextTick, shallowRef} from 'vue';
        import {CrudSimpleForm as VueForm, CrudWizard as VueWizard, crudFormMessagesFa as vueFa} from './vue';

        const fields = [
          {key:'name', required:true, header:'نام', hint:'راهنمای میزبان', step:10, stepTitle:'سفارش'},
          {key:'quantity', type:'number', min:2, max:5, step:10},
          {key:'delivery', type:'select', options:[{label:'پست', value:'post'}], step:30, stepTitle:'ارسال'},
          {key:'note', dependsOn:'showNote', dependsValue:true, step:20},
          {key:'id', type:'hidden', defaultValue:42},
        ];
        const host = document.querySelector('main');
        const q = s => host.querySelector(s);
        const text = s => q(s)?.textContent.trim();
        const alerts = () => [...host.querySelectorAll('[role=alert], .baft-crud-field-error')].map(e => e.textContent.trim()).join(' | ');
        const button = label => [...host.querySelectorAll('button')].find(e => e.textContent.trim() === label);
        const mountReact = (wizard, onSave, onCancel) => {
          const Component = wizard ? ReactWizard : ReactForm;
          const root = createRoot(host);
          return {update: state => flushSync(() => root.render(<Component {...state} onSave={onSave} onCancel={onCancel} onValuesChange={() => {}} />)),
            sync: () => flushSync(() => {}), destroy: () => root.unmount()};
        };
        const mountAngular = async (wizard, onSave, onCancel) => {
          const app = await createApplication();
          const element = host.appendChild(document.createElement(wizard ? 'baft-crud-wizard' : 'baft-crud-simple-form'));
          const ref = createComponent(wizard ? CrudWizardComponent : CrudSimpleFormComponent, {hostElement: element, environmentInjector: app.injector});
          ref.instance.saved.subscribe(onSave);
          ref.instance.canceled.subscribe(onCancel);
          ref.setInput('showCancel', true);
          app.attachView(ref.hostView);
          const sync = async () => { app.tick(); await Promise.resolve(); app.tick(); };
          return {update: state => { for (const [k,v] of Object.entries(state)) ref.setInput(k,v); return sync(); },
            sync, destroy: () => { app.destroy(); element.remove(); }};
        };
        const mountVue = (wizard, onSave, onCancel) => {
          const Component = wizard ? VueWizard : VueForm;
          const state = shallowRef({fields: [], values: {}});
          const app = createApp({render: () => h(Component, {...state.value, onSave, onCancel})});
          app.mount(host);
          return {update: value => { state.value = value; return nextTick(); }, sync: nextTick, destroy: () => app.unmount()};
        };
        (async () => {
          if (vueFa !== crudFormMessagesFa) throw Error('Public adapters do not share the preset');
          for (const mount of [mountReact, mountAngular, mountVue]) {
            const equal = (actual, expected, message) => {
              if (JSON.stringify(actual) !== JSON.stringify(expected)) throw Error(mount.name + ' ' + message + ': ' + JSON.stringify(actual));
            };
            const saved = [];
            let cancels = 0;
            const start = wizard => mount(wizard, value => saved.push(value), () => ++cancels);
            let view = await start(false);
            const click = async label => {
              const control = button(label);
              if (!control) throw Error(mount.name + ': missing ' + label);
              control.click(); await view.sync();
            };
            let values = {quantity:1, delivery:'unknown', note:'keep', extra:'record data'};
            const update = messages => view.update({fields, values, messages});
            const description = () => document.getElementById(q('input').getAttribute('aria-describedby'))?.textContent.trim();
            await update(undefined);
            equal(text('option'), 'Choose…', 'English placeholder');
            equal(description(), 'راهنمای میزبان', 'host hint is associated with its field');
            await click('Save');
            equal(alerts(), 'Required | Minimum: 2 | Choose an available option', 'English validation');
            equal(description(), 'Required', 'validation replaces the associated hint');
            await update({save:'ثبت', required:'', minimum:undefined});
            equal(alerts(), ' | Minimum: 2 | Choose an available option', 'partial fallback and empty override');
            equal(q('input').getAttribute('aria-invalid'), 'true', 'empty copy does not mark the field valid');
            await click('ثبت');
            equal(saved.length, 0, 'empty copy cannot bypass validation');
            await update(crudFormMessagesFa);
            equal(text('option'), 'انتخاب کنید…', 'Persian placeholder');
            if (mount === mountAngular) equal(text('.baft-crud-error-summary strong'), 'خطاهای زیر را برطرف کنید', 'Persian error summary');
            equal(text('option:nth-child(2)'), 'پست', 'host option label');
            equal(alerts(), 'تکمیل این فیلد الزامی است | حداقل: ۲ | یکی از گزینه‌های موجود را انتخاب کنید', 'Persian validation');
            equal(description(), 'تکمیل این فیلد الزامی است', 'localized validation is associated with its field');
            values = {...values, name:'آبان', quantity:6, delivery:'post'};
            await update(crudFormMessagesFa);
            equal(alerts(), 'حداکثر: ۵', 'Persian maximum');
            values = {...values, quantity:'wrong'};
            await update(crudFormMessagesFa);
            equal(alerts(), 'یک عدد وارد کنید', 'Persian invalid number');
            await click('انصراف');
            equal(cancels, 1, 'localized Cancel emits');
            view.destroy();

            view = await start(true);
            values = {...values, quantity:3};
            await update(crudFormMessagesFa);
            equal(text('[aria-live]'), 'مرحلهٔ ۱ از ۲: سفارش', 'one-based Persian progress');
            await click('بعدی');
            equal(text('[aria-live]'), 'مرحلهٔ ۲ از ۲: ارسال', 'nonconsecutive step IDs are not displayed');
            await update({stepProgress:(current, total, title) => [title, current, total].join('/')});
            equal(text('[aria-live]'), 'ارسال/2/2', 'custom progress keeps active step');
            values = {...values, showNote:true};
            await update(crudFormMessagesFa);
            equal(text('[aria-live]'), 'مرحلهٔ ۳ از ۳: ارسال', 'inserting an earlier step keeps the active step');
            await click('قبلی');
            equal(text('[aria-live]'), 'مرحلهٔ ۲ از ۳', 'untitled Persian progress');
            await update(undefined);
            equal(text('[aria-live]'), 'Step 2 of 3', 'untitled English progress omits legacy trailing punctuation');
            await click('Next');
            values = {...values, showNote:false, name:''};
            await update(crudFormMessagesFa);
            await click('ذخیره');
            equal(text('[aria-live]'), 'مرحلهٔ ۱ از ۲: سفارش', 'Save still returns to an invalid earlier step');
            equal(alerts(), 'تکمیل این فیلد الزامی است', 'earlier error is localized');
            values = {...values, name:'آبان'};
            await update(crudFormMessagesFa);
            await click('بعدی');
            await click('ذخیره');
            equal(saved.length, 1, 'wizard saves once');
            for (const [key, value] of Object.entries({...values, id:42})) equal(saved[0][key], value, 'full draft: ' + key);
            view.destroy();
          }
          document.querySelector('output').textContent = 'PASSED';
        })().catch(error => document.querySelector('output').textContent = error.stack);
      `}, nodePaths: [resolve('node_modules')], bundle: true, outfile: join(dir, 'app.js'),
        define: {'process.env.NODE_ENV': '"production"'}});
      const path = join(dir, 'index.html');
      await writeFile(path, '<!doctype html><meta charset="utf-8"><main lang="fa" dir="rtl"></main><output></output><script src="app.js"></script>');
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Page.navigate', {url: pathToFileURL(path).href});
        assert.equal(await waitFor('localization results', async () =>
          await evaluate("document.querySelector('output')?.textContent") || undefined), 'PASSED');
      });
    } finally {
      await rm(dir, {recursive: true, force: true, maxRetries: 10, retryDelay: 100});
    }
  });
