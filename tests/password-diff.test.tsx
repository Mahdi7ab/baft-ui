import assert from 'node:assert/strict';
import {readFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftDiffViewer, BaftPasswordInput} from '../react';
import {BaftPasswordInput as VuePasswordInput} from '../vue';
import {diffLabels, textDiff} from '../shared/record-views/text-diff';
import {passwordInputLabels} from '../shared/fields/password-input';
import {browser} from './helpers/reference-browser';

test('line comparison preserves both inputs, numbering and whitespace', () => {
  const examples = [
    ['', ''], ['', 'a\n'], ['a\n', ''], ['a\r\nb\r\nc', 'a\nb\nd'],
    ['a\nb\na\nc', 'b\na\nb\nc'], ['سلام\n  متن', 'سلام\n\tمتن'], ['<script>', '<img>'],
  ];
  const normalize = (value: string) => value.replace(/\r\n?/g, '\n');
  for (const [before, after] of examples) {
    const diff = textDiff(before, after);
    assert.equal(diff.truncated, false);
    const old = diff.lines.filter(line => line.kind !== 'added'), next = diff.lines.filter(line => line.kind !== 'removed');
    assert.equal(old.map(line => line.text).join('\n'), normalize(before));
    assert.equal(next.map(line => line.text).join('\n'), normalize(after));
    assert.deepEqual(old.map(line => line.before), old.map((_, i) => i + 1));
    assert.deepEqual(next.map(line => line.after), next.map((_, i) => i + 1));
    assert.equal(diff.added, diff.lines.filter(line => line.kind === 'added').length);
    assert.equal(diff.removed, diff.lines.filter(line => line.kind === 'removed').length);
  }
  assert.deepEqual(textDiff('a\nb\nc', 'a\nx\nc').lines.map(line => line.kind), ['unchanged', 'removed', 'added', 'unchanged']);
});

test('large comparisons are bounded and disclose coarse or truncated results', () => {
  const lines = (prefix: string, count: number) => Array.from({length: count}, (_, i) => prefix + i).join('\n');
  const coarse = textDiff(lines('a', 501), lines('b', 501));
  assert.equal(coarse.coarse, true); assert.equal(coarse.added, 501); assert.equal(coarse.removed, 501);
  const limited = textDiff('a\nb\nc', 'a\nx\ny', 2);
  assert.equal(limited.truncated, true); assert.equal(limited.lines.length, 3);
  assert.equal(textDiff('a\nb', 'a\nc', -1).truncated, true);
  assert.equal(textDiff('a', 'b', NaN).truncated, false);
  assert.equal(diffLabels('en').summary(2, 1), '2 lines added, 1 line removed');
  assert.equal(passwordInputLabels('en-US').showName('Password'), 'Show Password');
  assert.equal(passwordInputLabels('fa-IR').hideName('رمز'), 'پنهان کردن رمز');
});

test('server output masks passwords, links help and escapes comparison text', () => {
  const field = renderToStaticMarkup(<BaftPasswordInput label="Password" value="secret" onValueChange={() => {}}
    locale="en" hint="Use a passphrase" error="Required" describedBy="password-policy"/>);
  assert.match(field, /type="password"/); assert.match(field, /aria-invalid="true"/);
  assert.doesNotMatch(field, /secret/);
  assert.match(field, /aria-describedby="password-policy [^"]+-hint [^"]+-error"/); assert.match(field, /Show Password/);
  const diff = renderToStaticMarkup(<BaftDiffViewer before="<script>" after="<img>" locale="en"/>);
  assert.match(diff, /&lt;script&gt;/); assert.match(diff, /&lt;img&gt;/);
  assert.match(diff, /data-kind="removed"/); assert.match(diff, /data-kind="added"/);
  assert.match(diff, /role="region"/); assert.doesNotMatch(diff, /<script>/);
});

test('Vue server output omits supplied passwords', async () => {
  const html = await renderToString(createSSRApp({render: () => h(VuePasswordInput, {label: 'Password', modelValue: 'private value', describedBy: 'policy'})}));
  assert.match(html, /type="password"/); assert.doesNotMatch(html, /private value/);
  assert.match(html, /aria-describedby="policy"/);
});

test('password and diff support native forms, keyboard and accessibility in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-password-diff-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/fields/password-input.ts'), resolve('angular/presentation/diff-viewer.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {Component} from '@angular/core'; import {FormControl, ReactiveFormsModule} from '@angular/forms';
      import {createApplication} from '@angular/platform-browser'; import {createComponent} from '@angular/core';
      import {BaftPasswordInputComponent} from ${JSON.stringify(join(dir, 'angular/fields/password-input.js'))};
      import {BaftDiffViewerComponent} from ${JSON.stringify(join(dir, 'angular/presentation/diff-viewer.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp, h, ref, nextTick} from 'vue';
      import {BaftPasswordInput as RP, BaftDiffViewer as RD} from './react';
      import {BaftPasswordInput as VP, BaftDiffViewer as VD} from './vue';
      const AngularForm = Component({standalone:true, imports:[ReactiveFormsModule,BaftPasswordInputComponent,BaftDiffViewerComponent],
        template:'<baft-password-input fieldId="ng-password" label="Password" locale="en" name="password" describedBy="Angular-policy" [formControl]="control" />' +
          '<baft-diff-viewer locale="en" [before]="before" [after]="after" />'})(class {
          control = new FormControl('initial',{nonNullable:true}); before='First\\nOld'; after='First\\nNew';
        });
      (async () => {
        const app = await createApplication(); window.disablePassword = {};
        for (const framework of ['React','Vue','Angular']) {
          const form = document.createElement('form'); form.id=framework; form.dir='rtl'; document.body.append(form);
          const policy=document.createElement('p'); policy.id=framework+'-policy'; policy.textContent='Password policy'; form.append(policy);
          const host = document.createElement('div'); form.append(host);
          if (framework === 'React') {
            const root = createRoot(host);
            function View() {const [value,set] = React.useState('initial'), [disabled,disable] = React.useState(false);
              window.disablePassword[framework] = v => flushSync(() => disable(v));
              return React.createElement(React.Fragment,null,React.createElement(RP,{label:'Password',locale:'en',name:'password',
                value,onValueChange:set,disabled,hint:'Help',error:'Check password',describedBy:'React-policy'}),
                React.createElement(RD,{before:'First\\nOld',after:'First\\nNew',locale:'en'}));}
            flushSync(() => root.render(React.createElement(View)));
          } else if (framework === 'Vue') {
            const value=ref('initial'), disabled=ref(false); window.disablePassword[framework] = v => {disabled.value=v;};
            createApp({setup:()=>()=>[h(VP,{label:'Password',locale:'en',name:'password',modelValue:value.value,disabled:disabled.value,
              hint:'Help',error:'Check password',describedBy:'Vue-policy','onUpdate:modelValue':v=>{value.value=v;}}),h(VD,{before:'First\\nOld',after:'First\\nNew',locale:'en'})]}).mount(host);
          } else {
            const view=createComponent(AngularForm,{environmentInjector:app.injector,hostElement:host});
            app.attachView(view.hostView); app.tick(); window.disablePassword[framework] = v => {
              if(v) view.instance.control.disable(); else view.instance.control.enable(); app.tick();};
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
      for (const css of ['tokens', 'accessibility', 'password-input', 'diff-viewer']) {
        await page.addStyleTag({content: (await readFile(resolve(`styles/${css}.css`), 'utf8')).replace(/^@import.*$/gm, '')});
      }
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.addScriptTag({path: createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
      await page.waitForFunction(() => (window as any).fixtureReady || (window as any).fixtureError);
      assert.equal(await page.evaluate(() => (window as any).fixtureError), undefined);
      for (const framework of ['React', 'Vue', 'Angular']) {
        const host = page.locator('#' + framework), input = host.locator('input'), show = host.getByRole('button', {name: 'Show Password'});
        await expect(input).toHaveAttribute('type', 'password');
        assert.ok((await input.getAttribute('aria-describedby'))?.split(' ').includes(framework + '-policy'));
        await expect(input).toHaveValue('initial');
        await input.fill('test passphrase');
        if (framework !== 'Angular') assert.equal(await host.evaluate(el => new FormData(el as HTMLFormElement).get('password')), 'test passphrase');
        await show.press('Space'); await expect(input).toHaveAttribute('type', 'text');
        await expect(host.getByRole('button', {name: 'Hide Password'})).toBeFocused();
        await page.evaluate(id => (window as any).disablePassword[id](true), framework);
        await expect(input).toBeDisabled(); await expect(input).toHaveAttribute('type', 'password');
        await page.evaluate(id => (window as any).disablePassword[id](false), framework);
        await expect(input).toBeEnabled(); await expect(input).toHaveAttribute('type', 'password');
        const diff = host.locator('.bf-diff-viewer');
        await expect(diff.locator('tr[data-kind=added]')).toHaveCount(1);
        await expect(diff.locator('tr[data-kind=removed]')).toHaveCount(1);
        await diff.getByRole('region').focus();
        await expect(diff.getByRole('region')).toBeFocused();
        for (const theme of ['light', 'dark']) {
          await page.evaluate(theme => {document.documentElement.dataset.theme = theme;}, theme);
          const violations = await host.evaluate(async el => (await (window as any).axe.run(el, {
            runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']},
          })).violations.map((v: any) => ({id: v.id, nodes: v.nodes.map((n: any) => n.failureSummary)})));
          assert.deepEqual(violations, [], `${framework} ${theme}`);
          assert.ok(await host.evaluate(el => el.scrollWidth <= el.clientWidth + 1), `${framework} ${theme} overflow`);
        }
      }
      assert.deepEqual(errors, []); await page.close();
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 10});}
});
