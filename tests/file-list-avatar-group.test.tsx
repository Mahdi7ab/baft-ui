import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftAvatarGroup, BaftFileList} from '../react';
import {BaftAvatarGroup as VueAvatarGroup, BaftFileList as VueFileList} from '../vue';
import {fileListText, fileProgress} from '../shared/fields/file-list';
import {avatarGroupLimit} from '../shared/record-views/avatar-group';
import {browser} from './helpers/reference-browser';

test('file status values and avatar limits handle invalid input and localize', () => {
  assert.equal(fileProgress(-4), 0); assert.equal(fileProgress(150), 100);
  assert.equal(fileProgress(NaN), undefined); assert.equal(fileProgress(undefined), undefined);
  const en = fileListText('en'), fa = fileListText('fa');
  assert.equal(en.size(0), '0 B'); assert.equal(en.size(245000), '245 KB');
  assert.equal(en.size(-1), ''); assert.equal(en.size(Infinity), '');
  assert.equal(fa.status.error, 'ناموفق'); assert.equal(en.retryName('a.pdf'), 'Retry a.pdf');
  assert.deepEqual([avatarGroupLimit(), avatarGroupLimit(0), avatarGroupLimit(99), avatarGroupLimit(NaN)], [4, 1, 12, 4]);
});

test('server output escapes names and exposes empty and indeterminate states', async () => {
  const items = [{id: '1', name: '<report>', status: 'uploading' as const}];
  const markup = renderToStaticMarkup(<BaftFileList items={items} locale="en"/>);
  assert.match(markup, /&lt;report&gt;/); assert.match(markup, /<progress max="100" aria-label="Upload progress for &lt;report&gt;"/);
  assert.match(renderToStaticMarkup(<BaftAvatarGroup members={[]} locale="en"/>), /No members to display/);
  const vue = await renderToString(createSSRApp(() => h(VueFileList, {items, locale: 'en'})));
  const group = await renderToString(createSSRApp(() => h(VueAvatarGroup, {members: [{id: '1', name: '<Sara>'}], locale: 'en'})));
  assert.match(vue, /&lt;report&gt;/); assert.match(group, /&lt;Sara&gt;/);
});

test('file actions and avatar disclosure work in React, Vue and Angular at narrow widths', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-file-avatar-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/fields/file-list.ts'), resolve('angular/presentation/avatar-group.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {createApplication} from '@angular/platform-browser'; import {createComponent} from '@angular/core';
      import {BaftFileListComponent} from ${JSON.stringify(join(dir, 'angular/fields/file-list.js'))};
      import {BaftAvatarGroupComponent} from ${JSON.stringify(join(dir, 'angular/presentation/avatar-group.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp, h, ref, nextTick} from 'vue';
      import {BaftFileList as RF, BaftAvatarGroup as RG} from './react';
      import {BaftFileList as VF, BaftAvatarGroup as VG} from './vue';
      const items = [{id:'a',name:'report.pdf',status:'uploading',progress:42},{id:'b',name:'failed.pdf',status:'error',error:'Offline'}];
      const members = ['Sara','Amir','Mina'].map(name=>({id:name,name}));
      window.events={}; window.disable={};
      (async()=>{
        const app=await createApplication();
        for(const framework of ['React','Vue','Angular']) {
          const host=document.createElement('div'); host.id=framework; document.body.append(host);
          const events=window.events[framework]=[];
          if(framework==='React') {
            const root=createRoot(host);
            function View(){const [disabled,set]=React.useState(false); window.disable[framework]=v=>flushSync(()=>set(v));
              return React.createElement(React.Fragment,null,React.createElement(RF,{items,locale:'en',removable:true,retryable:true,disabled,
                onRemove:id=>events.push('remove:'+id),onRetry:id=>events.push('retry:'+id)}),React.createElement(RG,{members,maxVisible:2,locale:'en'}));}
            flushSync(()=>root.render(React.createElement(View)));
          } else if(framework==='Vue') {
            const disabled=ref(false); window.disable[framework]=v=>{disabled.value=v;};
            createApp({setup:()=>()=>[h(VF,{items,locale:'en',removable:true,retryable:true,disabled:disabled.value,
              onRemove:id=>events.push('remove:'+id),onRetry:id=>events.push('retry:'+id)}),h(VG,{members,maxVisible:2,locale:'en'})]}).mount(host);
          } else {
            const fileHost=document.createElement('div'), groupHost=document.createElement('div'); host.append(fileHost,groupHost);
            const f=createComponent(BaftFileListComponent,{environmentInjector:app.injector,hostElement:fileHost});
            f.setInput('items',items); f.setInput('locale','en'); f.setInput('removable',true); f.setInput('retryable',true);
            f.instance.remove.subscribe(id=>events.push('remove:'+id)); f.instance.retry.subscribe(id=>events.push('retry:'+id));
            const g=createComponent(BaftAvatarGroupComponent,{environmentInjector:app.injector,hostElement:groupHost});
            g.setInput('members',members); g.setInput('maxVisible',2); g.setInput('locale','en');
            app.attachView(f.hostView); app.attachView(g.hostView); app.tick();
            window.disable[framework]=v=>{f.setInput('disabled',v);app.tick();};
          }
        }
        await nextTick(); window.ready=true;
      })().catch(e=>{window.failure=String(e.stack??e);});
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'), define: {'process.env.NODE_ENV': '"production"'}});
    await writeFile(join(dir, 'fixture.html'), '<!doctype html><html lang="en"><body style="background:var(--ui-page);color:var(--ui-text)"></body></html>');
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 640}}), errors: string[] = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(pathToFileURL(join(dir, 'fixture.html')).href);
      for (const css of ['tokens', 'accessibility', 'presentation', 'file-list', 'avatar-group']) {
        await page.addStyleTag({content: (await readFile(resolve(`styles/${css}.css`), 'utf8')).replace(/^@import.*$/gm, '')});
      }
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.addScriptTag({path: createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
      await page.waitForFunction(() => (window as any).ready || (window as any).failure);
      assert.equal(await page.evaluate(() => (window as any).failure), undefined);
      for (const framework of ['React', 'Vue', 'Angular']) {
        const host = page.locator('#' + framework), retry = host.getByRole('button', {name: 'Retry failed.pdf'});
        await expect(host.getByRole('progressbar', {name: 'Upload progress for report.pdf'})).toHaveAttribute('value', '42');
        await retry.press('Enter');
        await expect(host.locator('li').filter({hasText: 'failed.pdf'})).toBeFocused();
        await host.getByRole('button', {name: 'Remove report.pdf'}).press('Space');
        await expect(retry).toBeFocused();
        assert.deepEqual(await page.evaluate(id => (window as any).events[id], framework), ['retry:b', 'remove:a']);
        await page.evaluate(id => (window as any).disable[id](true), framework);
        await expect(retry).toBeDisabled();
        const summary = host.locator('.bf-avatar-group summary');
        await summary.press('Enter');
        await expect(host.getByText('Mina', {exact: true})).toBeVisible();
        await summary.press('Space');
        await expect(host.getByText('Mina', {exact: true})).toBeHidden();
        for (const theme of ['light', 'dark']) {
          await page.evaluate(theme => {document.documentElement.dataset.theme = theme;}, theme);
          assert.ok(await host.evaluate(el => el.scrollWidth <= el.clientWidth + 1), `${framework} overflow`);
          const violations = await host.evaluate(async el => (await (window as any).axe.run(el, {
            runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']},
          })).violations.map((v: any) => ({id: v.id, nodes: v.nodes.map((n: any) => n.failureSummary)})));
          assert.deepEqual(violations, [], `${framework} ${theme}`);
        }
      }
      assert.deepEqual(errors, []); await page.close();
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 10});}
});
