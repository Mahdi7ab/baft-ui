import assert from 'node:assert/strict';
import test from 'node:test';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {basename, join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {chromium, type Page} from 'playwright';
import {browser} from './helpers/reference-browser';

const angularFixture = `
import '@angular/compiler';
import {Component, signal} from '@angular/core';
import {createApplication} from '@angular/platform-browser';
import {UiCartMenuComponent, UiGlobalSearchComponent, UiNotificationMenuComponent, UiQuickAccessMenuComponent, UiDataStateComponent} from '../../../angular';
@Component({selector:'app-test', imports:[UiCartMenuComponent, UiGlobalSearchComponent, UiNotificationMenuComponent, UiQuickAccessMenuComponent, UiDataStateComponent], template: \`
  <div id="search-host"><app-global-search [query]="query()" [open]="open()" [groups]="groups"
    (queryChange)="query.set($event)" (openChange)="open.set($event)" (selectResult)="select()" /></div>
  <div id="cart-host"><app-cart-menu [items]="items()" (remove)="items.set([])" /></div>
  <div id="notice-host"><app-notification-menu [items]="notices()" (markAllRead)="notices.set([])" /></div>
  <div id="quick-host"><app-quick-access-menu [items]="shortcuts" /></div>
  <app-data-state state="error" />
\`})
class Fixture {
  query = signal('box'); open = signal(true);
  groups = [{id:'g', label:'Group', results:[{id:'a',label:'First'}, {id:'b',label:'Second'}]}];
  items = signal([{id:'a',name:'Box',quantity:1,price:'5'}]);
  notices = signal([{id:'n',title:'Notice',message:'Message',isRead:false}]);
  shortcuts = [{id:'s',label:'Orders',href:'#orders'}];
  select() { this.open.set(false); }
}
createApplication().then(app => app.bootstrap(Fixture));
`;

const reactFixture = `
import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {GlobalSearch} from './react/navigation/global-search';
import {CartMenu} from './react/navigation/cart-menu';
import {NotificationMenu} from './react/navigation/notification-menu';
import {QuickAccessMenu} from './react/navigation/quick-access-menu';
import {DataState} from './react/primitives';
function Fixture() {
  const [query, setQuery] = useState('box'), [open, setOpen] = useState(true);
  const [items, setItems] = useState([{id:'a',name:'Box',quantity:1,price:'5'}]);
  const [notices, setNotices] = useState([{id:'n',title:'Notice',message:'Message',isRead:false}]);
  const groups = [{id:'g',label:'Group',results:[{id:'a',label:'First'},{id:'b',label:'Second'}]}];
  const h = React.createElement;
  return h(React.Fragment, null,
    h('div', {id:'search-host'}, h(GlobalSearch, {query,open,groups,onQueryChange:setQuery,onOpenChange:setOpen,onSelectResult:()=>setOpen(false)})),
    h('div', {id:'cart-host'}, h(CartMenu, {items,onRemove:()=>setItems([])})),
    h('div', {id:'notice-host'}, h(NotificationMenu, {items:notices,onMarkAllRead:()=>setNotices([])})),
    h('div', {id:'quick-host'}, h(QuickAccessMenu, {items:[{id:'s',label:'Orders',href:'#orders'}]})),
    h(DataState, {state:'error'}));
}
createRoot(document.querySelector('#app')).render(React.createElement(Fixture));
`;

const vueFixture = `
import {createApp, h, ref} from 'vue';
import {GlobalSearch} from './vue/navigation/search';
import {CartMenu, NotificationMenu, QuickAccessMenu} from './vue/navigation/action-menus';
import {DataState} from './vue/feedback/status';
createApp({setup() {
  const query = ref('box'), open = ref(true);
  const items = ref([{id:'a',name:'Box',quantity:1,price:'5'}]);
  const notices = ref([{id:'n',title:'Notice',message:'Message',isRead:false}]);
  const groups = [{id:'g',label:'Group',results:[{id:'a',label:'First'},{id:'b',label:'Second'}]}];
  return () => h('div', [
    h('div', {id:'search-host'}, h(GlobalSearch, {query:query.value,open:open.value,groups,
      onQueryChange:v=>query.value=v,onOpenChange:v=>open.value=v,onSelectResult:()=>open.value=false})),
    h('div', {id:'cart-host'}, h(CartMenu, {items:items.value,onRemove:()=>items.value=[]})),
    h('div', {id:'notice-host'}, h(NotificationMenu, {items:notices.value,onMarkAllRead:()=>notices.value=[]})),
    h('div', {id:'quick-host'}, h(QuickAccessMenu, {items:[{id:'s',label:'Orders',href:'#orders'}]})),
    h(DataState, {state:'error'})]);
}}).mount('#app');
`;

async function checkNavigation(page: Page) {
  const input = page.locator('#search-host input[type=search]');
  const results = page.locator('#search-host .ui-nav-panel button');
  await input.focus();
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), 'First');
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), 'Second');
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('Escape');
  assert.ok(await input.evaluate(el => el === document.activeElement));
  await results.first().waitFor({state: 'detached'});
  assert.equal(await results.count(), 0);
  await page.keyboard.press('ArrowDown');
  await results.first().waitFor();
  await page.waitForFunction(() => document.activeElement?.textContent?.trim() === 'First');
  await page.keyboard.press('Enter');
  assert.ok(await input.evaluate(el => el === document.activeElement));
  await page.locator('#search-host .ui-nav-row button').click();
  await page.waitForFunction(() => (document.querySelector('#search-host input') as HTMLInputElement).value === '');
  assert.equal(await input.inputValue(), '');
  assert.ok(await input.evaluate(el => el === document.activeElement));

  for (const host of ['cart', 'notice', 'quick']) {
    const details = page.locator(`#${host}-host details`);
    const summary = details.locator('summary');
    await summary.click();
    assert.ok(await details.evaluate(el => (el as HTMLDetailsElement).open), `${host} opens`);
    const control = details.locator(host === 'quick' ? 'a' : 'button').first();
    await control.focus();
    await page.keyboard.press('Escape');
    assert.equal(await details.evaluate(el => (el as HTMLDetailsElement).open), false);
    assert.ok(await summary.evaluate(el => el === document.activeElement));
    if (host !== 'quick') {
      await summary.click();
      await control.click();
      assert.ok(await summary.evaluate(el => el === document.activeElement));
    }
  }
  await input.focus();
  await page.locator('#search-host .ui-nav-panel').waitFor();
  await page.keyboard.press('Tab');
  await page.locator('#search-host .ui-nav-panel').waitFor({state: 'hidden'});
  assert.equal(await page.locator('[data-state=error]').count(), 1);
  const colors = await page.locator('[data-state=error]').evaluate(element => {
    const sample = document.createElement('span');
    sample.style.backgroundColor = 'var(--ui-danger-surface)';
    element.append(sample);
    const result = [getComputedStyle(element).backgroundColor, getComputedStyle(sample).backgroundColor];
    sample.remove();
    return result;
  });
  assert.equal(colors[0], colors[1], 'error state uses the semantic danger surface');
}

test('navigation restores focus, supports arrow keys and keeps mobile panels in flow',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-navigation-keyboard-'));
    const scratch = await mkdtemp(resolve('tests/fixtures/navigation-keyboard-'));
    let chrome: Awaited<ReturnType<typeof chromium.launch>> | undefined;
    try {
      const fixture = join(scratch, 'fixture.ts');
      await writeFile(fixture, angularFixture);
      const {options, errors} = readConfiguration(resolve('angular/tsconfig.json'));
      const {diagnostics} = performCompilation({rootNames: [fixture], options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics([...errors, ...diagnostics]), '');
      await build({entryPoints: [join(dir, 'tests', 'fixtures', basename(scratch), 'fixture.js')],
        nodePaths: [resolve('node_modules')], bundle: true, outfile: join(dir, 'angular.js')});
      await build({stdin: {contents: reactFixture, resolveDir: resolve('.'), loader: 'js'},
        bundle: true, outfile: join(dir, 'react.js'), define: {'process.env.NODE_ENV': '"development"'}});
      await build({stdin: {contents: vueFixture, resolveDir: resolve('.'), loader: 'js'},
        bundle: true, outfile: join(dir, 'vue.js'), define: {'process.env.NODE_ENV': '"development"',
          __VUE_OPTIONS_API__: 'true', __VUE_PROD_DEVTOOLS__: 'false', __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false'}});
      const css = ['tokens', 'navigation', 'react'].map(name =>
        `<link rel="stylesheet" href="${pathToFileURL(resolve('styles', name + '.css')).href}">`).join('');
      for (const framework of ['angular', 'react', 'vue']) {
        await writeFile(join(dir, framework + '.html'), `<!doctype html><meta charset=utf-8>${css}` +
          `${framework === 'angular' ? '<app-test></app-test>' : '<div id="app"></div>'}<script src="${framework}.js"></script>`);
      }
      chrome = await chromium.launch({executablePath: browser});
      for (const framework of ['angular', 'react', 'vue']) {
        const page = await chrome.newPage({viewport: {width: 320, height: 800}});
        const errors: string[] = [];
        page.on('pageerror', error => errors.push(error.message));
        try {
          await page.goto(pathToFileURL(join(dir, framework + '.html')).href);
          await page.locator('#search-host input').waitFor({timeout: 8_000});
          assert.equal(await page.locator('#search-host .ui-nav-panel').evaluate(el => getComputedStyle(el).position), 'static');
          await checkNavigation(page);
          await page.setViewportSize({width: 1100, height: 800});
          await page.locator('#search-host input').focus();
          await page.locator('#search-host .ui-nav-panel').waitFor();
          assert.equal(await page.locator('#search-host .ui-nav-panel').evaluate(el => getComputedStyle(el).position), 'absolute');
        } catch (error) {
          throw new Error(`${framework} navigation: ${errors.join('; ')}`, {cause: error});
        } finally { await page.close(); }
      }
    } finally {
      await chrome?.close();
      for (const path of [scratch, dir]) await rm(path, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
    }
  });
