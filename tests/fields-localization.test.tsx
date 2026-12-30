import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {build} from 'esbuild';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {h} from 'vue';
import {compileScript, parse} from 'vue/compiler-sfc';
import {renderToString} from 'vue/server-renderer';
import {demos as display} from '../examples/vue-demos/display';
import {demos as forms} from '../examples/vue-demos/forms';
import * as R from '../react/fields';
import * as V from '../vue/forms';
import {BaftChip as VueChip} from '../vue/display/presentation';
import {addFiles, fileStatus, selectFiles} from '../shared/fields/files';
import {browser} from './helpers/reference-browser';

const file = (name: string, type = 'image/png', bytes = 2) => new File([new Uint8Array(bytes)], name, {type, lastModified: 1});

test('English live previews and copyable examples opt into English; Persian examples use defaults', async () => {
  for (const id of ['lookup', 'multi-select', 'file-upload', 'chip'] as const) {
    const demo = id === 'chip' ? display.chip : forms[id];
    const path = `../examples/docs-${id === 'chip' ? 'display' : 'forms'}/${id}`;
    for (const [suffix, variant] of [['', demo], ['.en', demo.english]] as const) {
      const read = (extension: string) => readFile(new URL(`${path}${suffix}.${extension}`, import.meta.url), 'utf8');
      const filename = `${id}${suffix}.vue`;
      const {descriptor, errors} = parse(variant.code, {filename});
      assert.deepEqual(errors, [], filename);
      compileScript(descriptor, {id: filename, inlineTemplate: true});
      for (const code of [await read('tsx'), await read('component.ts'), variant.code]) {
        if (suffix) assert.match(code, /<(?:Baft\w+|baft-[\w-]+)\b[^>]*\blocale="en"/, id);
        else assert.doesNotMatch(code, /\blocale=/, id);
      }
    }
    const preview = await renderToString(h(demo.english.component));
    assert.doesNotMatch(preview, /\p{Script=Arabic}/u, id);
    assert.match(preview, id === 'chip' ? /aria-label="Remove Shipping today"/ : id === 'file-upload' ? /Choose files/ : /Search/, id);
  }
});

test('file issues keep the accepted siblings, exact names and original rejection order in both languages', () => {
  const first = file('a.png'), second = file('b.png');
  const incoming = [file('a.png'), file('note.txt', 'text/plain'), file('large.png', 'image/png', 3), second, file('c.png')];
  const limits = {maxFiles: 2, maxBytes: 4, allowedTypes: ['image/*']};
  const fa = ['a.png: قبلاً انتخاب شده است', 'note.txt: نوع فایل مجاز نیست', 'large.png: حجم کل بیش از حد مجاز است', 'c.png: تعداد فایل‌ها بیش از حد مجاز است'];
  const en = ['a.png: Already selected', 'note.txt: File type is not allowed', 'large.png: Total file size exceeds the limit', 'c.png: Too many files'];
  assert.deepEqual(addFiles([first], incoming, limits), {files: [first, second], errors: fa});
  assert.deepEqual(addFiles([first], incoming, limits, 'en'), {files: [first, second], errors: en});
  const {issues} = selectFiles([first], incoming, limits);
  assert.equal(fileStatus(issues, 'fa'), fa.join('؛ '));
  assert.equal(fileStatus(issues, 'en'), en.join('; '));
});

for (const locale of [undefined, 'en'] as const) {
  test(`React and Vue localize native labels, optional actions and empty states (${locale ?? 'default'})`, async () => {
    const props = {locale, label: 'Items'}, options = [{key: 0, label: 'Zero'}, {key: '0', label: 'Locked', disabled: true}];
    const name = `پیوست-${'1234567890'.repeat(7)}.png`;
    const files = [file(name)], noop = () => {};
    const react = renderToStaticMarkup(<>
      <R.BaftChip locale={locale} text="Blue" onRemove={noop} />
      <R.BaftFileUpload {...props} value={files} onChange={noop} maxFiles={1} />
      <R.BaftEntityPicker {...props} options={[]} value={null} onChange={noop} onBrowse={noop} />
      <R.BaftMultiSelect {...props} options={options} value={[0]} onChange={noop} />
      <R.BaftMultiSelect {...props} options={[]} value={[]} onChange={noop} />
    </>);
    const vue = await renderToString(h('div', [
      h(VueChip, {locale, text: 'Blue', onRemove: noop}),
      h(V.BaftFileUpload, {...props, modelValue: files, maxFiles: 1}),
      h(V.BaftEntityPicker, {...props, options: [], browsable: true}),
      h(V.BaftMultiSelect, {...props, options, modelValue: [0]}),
      h(V.BaftMultiSelect, {...props, options: []}),
    ]));
    for (const html of [react, vue]) {
      const english = locale === 'en', remove = english ? 'Remove' : 'حذف';
      assert.ok(html.includes(`aria-label="${remove} Blue"`));
      assert.ok(html.includes(`<span>${name}</span><button`), 'the filename needs its own flex child');
      assert.ok(html.includes(`aria-label="${remove} ${name}"`));
      assert.ok(html.includes(`aria-label="${english ? 'Choose file' : 'انتخاب فایل'}"`));
      assert.ok(html.includes(english ? 'Or drop a file here' : 'یا فایل را اینجا رها کنید'));
      assert.match(html, english ? /<label>Select <select/ : /<label>انتخاب <select/);
      assert.equal(html.split(english ? 'Search <input' : 'جستجو <input').length - 1, 3);
      assert.equal(html.split(english ? 'No results found' : 'نتیجه‌ای یافت نشد').length - 1, 2);
      for (const label of english ? ['No selection', 'Browse list', 'Ungrouped', 'Deselect results', 'Select results']
        : ['بدون انتخاب', 'مرور فهرست', 'بدون گروه', 'لغو انتخاب نتایج', 'انتخاب نتایج']) {
        assert.ok(html.includes(`>${label}<`), label);
      }
    }
  });
}

test('switching locale relabels active upload errors and removal without changing the selection in any adapter',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, async () => {
    const {chromium, expect} = await import('@playwright/test');
    const {formatDiagnostics, performCompilation, readConfiguration} = await import('@angular/compiler-cli');
    const dir = await mkdtemp(join(tmpdir(), 'baft-field-locales-'));
    try {
      const {options} = readConfiguration(resolve('angular/tsconfig.json'));
      const {diagnostics} = performCompilation({rootNames: [resolve('angular/fields/file-upload.ts')],
        options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics(diagnostics), '');
      const bundle = await build({bundle: true, write: false, nodePaths: [resolve('node_modules')],
        stdin: {resolveDir: process.cwd(), loader: 'tsx', contents: `
          import '@angular/compiler';
          import {createApplication} from '@angular/platform-browser';
          import {createComponent} from '@angular/core';
          import {BaftFileUploadComponent} from ${JSON.stringify(join(dir, 'angular/fields/file-upload.js'))};
          import React, {useState} from 'react';
          import {createRoot} from 'react-dom/client';
          import {BaftFileUpload as ReactUpload} from './react/fields';
          import {createApp, h, ref} from 'vue';
          import {BaftFileUpload as VueUpload} from './vue/forms';

          const props = {label: 'Attachments', allowedTypes: ['text/plain'], maxFiles: 2, maxBytes: 4};
          function Upload({locale, disabled}) {
            const [files, setFiles] = useState([]);
            return <ReactUpload {...props} locale={locale} disabled={disabled} value={files} onChange={setFiles}/>;
          }
          const react = createRoot(document.querySelector('#react'));
          const locale = ref('fa'), files = ref([]), disabled = ref(false);
          createApp({render: () => h(VueUpload, {...props, locale: locale.value, disabled: disabled.value, modelValue: files.value,
            'onUpdate:modelValue': value => files.value = value})}).mount('#vue');
          createApplication().then(app => {
            const ng = createComponent(BaftFileUploadComponent, {hostElement: document.querySelector('#angular'), environmentInjector: app.injector});
            for (const [key, value] of Object.entries(props)) ng.setInput(key, value);
            app.attachView(ng.hostView);
            app.tick();
            react.render(<Upload/>);
            document.querySelector('#english').onclick = () => {
              ng.setInput('locale', 'en'); app.tick();
              locale.value = 'en'; react.render(<Upload locale="en"/>);
            };
            document.querySelector('#disable').onclick = () => {
              ng.setInput('disabled', true); app.tick();
              disabled.value = true; react.render(<Upload locale="en" disabled/>);
            };
          });
        `}});
      const chrome = await chromium.launch({executablePath: browser});
      try {
        const page = await chrome.newPage();
        await page.setContent('<button id="english">English</button><button id="disable">Disable</button><div id="angular"></div><div id="react"></div><div id="vue"></div>');
        for (const style of ['styles/tokens.css', 'styles/fields.css']) {
          await page.addStyleTag({content: await readFile(style, 'utf8')});
        }
        await page.addScriptTag({content: bundle.outputFiles[0].text});
        const hosts = ['angular', 'react', 'vue'].map(id => page.locator('#' + id));
        for (const host of hosts) {
          const picker = host.getByLabel('انتخاب فایل', {exact: true});
          await picker.evaluate((input: HTMLInputElement) => {
            const data = new DataTransfer();
            for (const name of ['a', 'a', 'jpeg', 'large', 'b', 'c']) {
              data.items.add(new File([name], name, {type: name === 'jpeg' ? 'image/jpeg' : 'text/plain', lastModified: 1}));
            }
            input.files = data.files;
            input.dispatchEvent(new Event('change', {bubbles: true}));
          });
          await expect(host.getByRole('status')).toContainText('a: قبلاً انتخاب شده است؛ jpeg: نوع فایل مجاز نیست');
          await expect(host.getByRole('button', {name: 'حذف a'})).toBeEnabled();
          await expect(picker).toHaveValue('');
        }
        await page.locator('#english').click();
        for (const host of hosts) {
          await expect(host.getByLabel('Choose files', {exact: true})).toBeVisible();
          await expect(host.getByRole('status')).toHaveText('a: Already selected; jpeg: File type is not allowed; large: Total file size exceeds the limit; c: Too many files');
          await host.getByRole('button', {name: 'Remove a'}).press('Space');
          await expect(host.getByRole('status')).toBeEmpty();
          await expect(host.getByRole('list').getByRole('button')).toHaveAccessibleName('Remove b');
          const picker = host.getByLabel('Choose files', {exact: true}), zone = host.locator('.bf-file-picker');
          await picker.focus(); await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab');
          await expect(picker).toBeFocused();
          await expect(zone).toHaveCSS('outline-style', 'solid');
          const transfer = await page.evaluateHandle(() => {
            const data = new DataTransfer();
            data.items.add(new File(['ok'], 'ok', {type: 'text/plain', lastModified: 1}));
            data.items.add(new File(['bad'], 'bad', {type: 'image/png', lastModified: 1}));
            return data;
          });
          await zone.dispatchEvent('dragenter', {dataTransfer: transfer});
          await expect(zone).toHaveAttribute('data-dragging', 'true');
          expect(await zone.evaluate((el, dataTransfer) => {
            const event = new DragEvent('dragover', {bubbles: true, cancelable: true, dataTransfer});
            el.dispatchEvent(event); return event.defaultPrevented;
          }, transfer)).toBe(true);
          await zone.dispatchEvent('drop', {dataTransfer: transfer});
          await expect(zone).not.toHaveAttribute('data-dragging');
          await expect(host.getByRole('status')).toHaveText('bad: File type is not allowed');
          await expect(host.getByRole('button', {name: 'Remove ok'})).toBeEnabled();
          await host.getByRole('button', {name: 'Remove ok'}).press('Enter');
          await expect(host.getByLabel('Choose files', {exact: true})).toBeFocused();
          await expect(host.getByRole('button', {name: 'Remove ok'})).toHaveCount(0);
        }
        await page.locator('#disable').click();
        for (const host of hosts) {
          await expect(host.getByLabel('Choose files', {exact: true})).toBeDisabled();
          const transfer = await page.evaluateHandle(() => {
            const data = new DataTransfer(); data.items.add(new File(['x'], 'extra', {type: 'text/plain'})); return data;
          });
          await host.locator('.bf-file-picker').dispatchEvent('drop', {dataTransfer: transfer});
          await expect(host.getByRole('button', {name: 'Remove extra'})).toHaveCount(0);
        }
      } finally { await chrome.close(); }
    } finally { await rm(dir, {recursive: true, force: true, maxRetries: 5}); }
  });
