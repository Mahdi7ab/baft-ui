import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('cohort and rank views support RTL, scrolling, keyboard data access and invalid updates in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-cohort-bump-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: ['angular/cohort-table.ts', 'angular/bump-chart.ts'].map(f => resolve(f)),
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    const source = (file: string) => JSON.stringify(resolve(file));
    const compiled = (file: string) => JSON.stringify(join(dir, 'angular', file + '.js'));
    await build({stdin: {resolveDir: process.cwd(), loader: 'ts', contents: `
      import '@angular/compiler';
      import {createComponent} from '@angular/core';
      import {createApplication} from '@angular/platform-browser';
      import {createElement as el, useState} from 'react';
      import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp, h, ref} from 'vue';
      import {BaftCohortTable as RC} from ${source('react/cohort-table.tsx')};
      import {BaftBumpChart as RB} from ${source('react/bump-chart.tsx')};
      import {BaftCohortTable as VC} from ${source('vue/cohort-table.ts')};
      import {BaftBumpChart as VB} from ${source('vue/bump-chart.ts')};
      import {BaftCohortTableComponent as AC} from ${compiled('cohort-table')};
      import {BaftBumpChartComponent as AB} from ${compiled('bump-chart')};
      (async () => {
        const app=await createApplication(), changes={}, periods=['Q1','Q2','Q3','Q4'];
        const cohorts=[{label:'January',size:80,retained:[80,40,0,null]}];
        const series=[{label:'Web',ranks:[2,1,null,3]},{label:'Store',ranks:[1,2,2,1]}];
        const common={locale:'en',dir:'rtl',periods};
        const make=(component,host,props) => {
          const instance=createComponent(component,{environmentInjector:app.injector,hostElement:document.querySelector(host)});
          for (const [key,value] of Object.entries(props)) instance.setInput(key,value);
          app.attachView(instance.hostView); return instance;
        };
        const ac=make(AC,'#angular-cohort',{...common,label:'Retention',cohorts});
        const ab=make(AB,'#angular-bump',{...common,label:'Ranks',series});
        changes.angular=() => {ac.setInput('cohorts',[{label:'Bad',size:0,retained:[]}]); ab.setInput('series',[{label:'Bad',ranks:[0]}]); app.tick();};
        function ReactFixture() {
          const [bad,setBad]=useState(false); changes.react=() => setBad(true);
          return el('div',null,el(RC,{...common,label:'Retention',cohorts:bad?[{label:'Bad',size:0,retained:[]}]:cohorts}),
            el(RB,{...common,label:'Ranks',series:bad?[{label:'Bad',ranks:[0]}]:series}));
        }
        flushSync(() => createRoot(document.querySelector('#react')).render(el(ReactFixture)));
        createApp({setup() {
          const bad=ref(false); changes.vue=() => {bad.value=true;};
          return () => h('div',[h(VC,{...common,label:'Retention',cohorts:bad.value?[{label:'Bad',size:0,retained:[]}]:cohorts}),
            h(VB,{...common,label:'Ranks',series:bad.value?[{label:'Bad',ranks:[0]}]:series})]);
        }}).mount('#vue');
        app.tick(); Object.assign(window,{changes,ready:true});
      })().catch(error => {document.querySelector('output').textContent=String(error.stack || error);});
    `}, bundle: true, jsx: 'automatic', nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js')});
    const styles = ['tokens', 'accessibility', 'cohort-table', 'bump-chart'];
    for (const name of styles) await copyFile(resolve('styles', name + '.css'), join(dir, name + '.css'));
    const html = join(dir, 'index.html');
    await writeFile(html, `<!doctype html><html lang="en" dir="rtl" data-theme="dark"><meta charset="utf-8">
      ${styles.map(name => '<link rel="stylesheet" href="' + name + '.css">').join('')}
      <style>main {inline-size:260px}</style><main>
      <div id="angular"><div id="angular-cohort"></div><div id="angular-bump"></div></div>
      <div id="react" hidden></div><div id="vue" hidden></div></main><output></output><script src="fixture.js"></script>`);
    await withChromiumBrowser(async ({send, evaluate}) => {
      await send('Page.navigate', {url: pathToFileURL(html).href});
      const ready = await waitFor('cohort fixture', async () => await evaluate(
        "document.querySelector('output')?.textContent || Boolean(window.ready)") || undefined);
      assert.equal(ready, true, String(ready));
      await send('Emulation.setEmulatedMedia', {features: [{name: 'forced-colors', value: 'active'}]});
      for (const name of ['angular', 'react', 'vue']) {
        await evaluate(`for (const id of ['angular','react','vue']) document.getElementById(id).hidden = id !== '${name}'`);
        await waitFor(name + ' scroll regions', async () => await evaluate(`(() => {
          const root=document.querySelector('#${name}');
          return ['.bf-cohort__scroll','.bf-bump__scroll'].every(s => root.querySelector(s)?.getAttribute('role') === 'region');
        })()`) || undefined);
        const info = await evaluate(`(() => {
          const root=document.querySelector('#${name}'), cohort=root.querySelector('.bf-cohort'), bump=root.querySelector('.bf-bump');
          const points=[...bump.querySelectorAll('.bf-bump__point[data-series="0"]')];
          return [cohort.textContent.includes('0%'), cohort.textContent.includes('Not observed'),
            cohort.querySelectorAll('th[scope=col]').length, points.length, points[0].getBoundingClientRect().left > points[1].getBoundingClientRect().left,
            bump.querySelector('.bf-bump__line[data-series="0"]').getAttribute('d').split('M').length - 1,
            getComputedStyle(bump.querySelector('.bf-bump__line')).stroke !== 'none',
            root.scrollWidth <= root.clientWidth + 1];
        })()`);
        assert.deepEqual(info, [true, true, 6, 3, true, 2, true, true], name);
        const sticky = await evaluate(`(() => {
          const root=document.querySelector('#${name}');
          return [['.bf-cohort__scroll','tbody th'],['.bf-bump__scroll','.bf-bump__axis']].map(([region, label]) => {
            const scroll=root.querySelector(region), header=scroll.querySelector(label), before=header.getBoundingClientRect().right;
            scroll.scrollLeft=-80; const after=header.getBoundingClientRect().right, moved=scroll.scrollLeft;
            scroll.scrollLeft=0; return [Math.abs(after-before) <= 1, moved < 0];
          });
        })()`);
        assert.deepEqual(sticky, [[true, true], [true, true]], name + ' sticky labels');
        await evaluate(`document.querySelector('#${name} .bf-bump__data summary').focus()`);
        await pressReferenceKey(send, 'Enter');
        assert.equal(await evaluate(`document.querySelector('#${name} .bf-bump__data').open`), true, name);
        assert.match(await evaluate(`document.querySelector('#${name} .bf-bump__data table').textContent`), /No data/);
        await evaluate(`window.changes.${name}()`);
        await waitFor(name + ' invalid messages', async () => await evaluate(`document.querySelectorAll('#${name} [role=status]').length === 2`) || undefined);
      }
    });
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});}
});
