import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {AuditLogTable as ReactAudit} from '../react/patterns/audit-log-table';
import {PriceTierDisplay as ReactTiers} from '../react/patterns/price-tier-display';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {demos} from '../examples/vue-demos/data';
import {AuditLogTable, PriceTierDisplay, type AuditLogTableProps, type PriceTierDisplayProps} from '../vue/data/patterns';

const ssr = (view: ReturnType<typeof h>) => renderToString(createSSRApp({render: () => view}));
const persian = /[\u0600-\u06ff]/u;

test('Vue report previews and copyable snippets opt in to English without formatter workarounds', async () => {
  for (const id of ['price-tier-display', 'audit-log-table'] as const) {
    const {component, english} = demos[id];
    const markup = await ssr(h(english.component));
    assert.match(await ssr(h(component)), persian);
    assert.doesNotMatch(markup + english.code, persian);
    assert.match(english.code, /locale="en"/);
    assert.match(markup, id === 'price-tier-display' ? /From 5 packages.*20,000.*1 more price/ : /Recent user activity.*Demo user.*Success.*180 ms/);
  }
});

const tiers = [{minQuantity: 1, unitPrice: 0}, {minQuantity: 1000, unitPrice: 12345}, {minQuantity: 2000, unitPrice: 9900}];
const occurredAt = '2025-04-09T07:25:00Z';
const entry = {id: 1, actorDisplayName: '', action: 'Update', httpMethod: 'POST', route: '/orders', occurredAt,
  level: 'warning', statusCode: 409, durationMilliseconds: 1250};
const date = (locale: string) => new Intl.DateTimeFormat(locale, {
  dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Tehran',
}).format(new Date(occurredAt));

function reportTests(name: string, renderTiers: (props: PriceTierDisplayProps) => Promise<string>, renderAudit: (props: AuditLogTableProps) => Promise<string>) {
  test(`${name}: tier limits, prices and quantities follow locale without replacing host formatters`, async () => {
    const original = await renderTiers({tiers});
    assert.equal(original, await renderTiers({tiers, locale: 'fa'}));
    assert.match(original, /فروش پلکانی.*از ۱ واحد.*۱۲٬۳۴۵.*۱ قیمت دیگر/);
    const english = await renderTiers({tiers, locale: 'en'});
    assert.doesNotMatch(english, persian);
    assert.match(english, /Tiered pricing.*From 1 unit<.*<dd>0<.*From 1,000 units.*12,345.*1 more price in product details/);
    assert.match(await renderTiers({tiers, locale: 'en', limit: 1}), /2 more prices/);
    const expanded = await renderTiers({tiers, locale: 'en', limit: 3, unitName: 'kg', formatPrice: value => `USD ${value}`});
    assert.match(expanded, /From 2,000 kg.*USD 9900/);
    assert.doesNotMatch(expanded, /<small>|[\u0600-\u06ff]/u);
    assert.doesNotMatch(await renderTiers({tiers: [], locale: 'en'}), /baft-pattern-tiers/);
  });

  test(`${name}: audit states and expanded details localize with stable timestamps and overrides`, async () => {
    const options = {entries: [entry], managementMode: true, showLevel: true};
    const original = await renderAudit(options);
    assert.equal(original, await renderAudit({...options, locale: 'fa'}));
    assert.match(original, /گزارش آخرین فعالیت کاربران.*کاربر سیستم.*هشدار.*فضای شخصی.*خطا \(409\).*1.3 ثانیه/);
    assert.ok(original.includes(date('fa-IR')));
    const entries = [entry, {...entry, id: 2, level: 'error', workshopName: 'West', durationMilliseconds: 180},
      {...entry, id: 3, level: 'info', storeName: 'East', statusCode: 204}, {...entry, id: 4, workspaceType: 'platform-admin'},
      {...entry, id: 5, workspaceType: 'crm', occurredAt: 'invalid date'}];
    const english = await renderAudit({...options, entries, locale: 'en'});
    assert.doesNotMatch(english, persian);
    assert.match(english, /aria-label="Recent user activity".*User.*Action.*Level.*Workspace.*Result.*Time/);
    assert.match(english, /System user.*Warning.*Personal workspace.*Error \(409\).*1.3 s/);
    assert.match(english, /Error.*Workshop: West.*180 ms.*Info.*Store: East.*Success.*Platform administration.*CRM.*invalid date/);
    assert.ok(english.includes(date('en-US')));
    const basic = await renderAudit({entries: [entry], locale: 'en', formatDate: value => `Host ${value}`});
    assert.match(basic, /datetime="2025-04-09T07:25:00Z">Host 2025-04-09T07:25:00Z/i);
    assert.doesNotMatch(basic, /Workspace|Warning|409/);
    assert.match(await renderAudit({locale: 'en', isLoading: true, hasError: true}), /role="status">Loading recent activity/);
    assert.match(await renderAudit({locale: 'en', hasError: true, onRetry: () => {}}), /role="alert">Could not load recent activity.*>Retry</);
    assert.match(await renderAudit({locale: 'en'}), /role="status">No activity recorded yet/);
    assert.match(await renderAudit({locale: 'en', emptyMessage: 'Custom'}), /role="status">Custom</);
  });
}

reportTests('Vue', props => ssr(h(PriceTierDisplay, props)), props => ssr(h(AuditLogTable, props)));
reportTests('React', async props => renderToStaticMarkup(<ReactTiers {...props} />), async props => renderToStaticMarkup(<ReactAudit {...props} />));

test('all six English report examples render localized labels, amounts and dates in Chrome',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000}, async () => {
    const {chromium, expect} = await import('@playwright/test');
    const {formatDiagnostics, performCompilation, readConfiguration} = await import('@angular/compiler-cli');
    const dir = await mkdtemp(join(tmpdir(), 'baft-report-locales-'));
    try {
      const {options} = readConfiguration(resolve('angular/tsconfig.json'));
      const rootNames = ['price-tier-display', 'audit-log-table'].map(id => resolve(`examples/docs-data/${id}.en.component.ts`));
      const {diagnostics} = performCompilation({rootNames, options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics(diagnostics), '');
      const ng = (path: string) => JSON.stringify(join(dir, `${path}.js`));
      const bundle = await build({bundle: true, write: false, nodePaths: [resolve('node_modules')], jsx: 'automatic', loader: {'.css': 'empty'},
        stdin: {resolveDir: process.cwd(), loader: 'tsx', contents: `
          import '@angular/compiler';
          import {createApplication} from '@angular/platform-browser';
          import {createComponent} from '@angular/core';
          import {PriceTierExampleComponent} from ${ng('examples/docs-data/price-tier-display.en.component')};
          import {AuditLogTableExampleComponent} from ${ng('examples/docs-data/audit-log-table.en.component')};
          import {PriceTierDisplayComponent, AuditLogTableComponent} from ${ng('angular/index')};
          import {createRoot} from 'react-dom/client';
          import ReactTiers from './examples/docs-data/price-tier-display.en';
          import ReactAudit from './examples/docs-data/audit-log-table.en';
          import {createApp, h} from 'vue';
          import {demos} from './examples/vue-demos/data';
          createRoot(document.querySelector('#react')).render(<><ReactTiers/><ReactAudit/></>);
          createApp({render: () => ['price-tier-display', 'audit-log-table'].map(id => h(demos[id].english.component))}).mount('#vue');
          createApplication().then(app => {
            function mount(id, component) {
              const hostElement = document.querySelector(id).appendChild(document.createElement('div'));
              const ref = createComponent(component, {hostElement, environmentInjector: app.injector});
              app.attachView(ref.hostView);
              return inputs => { for (const [k,v] of Object.entries(inputs)) ref.setInput(k, v); app.tick(); };
            }
            mount('#angular', PriceTierExampleComponent)({});
            mount('#angular', AuditLogTableExampleComponent)({});
            window.tiers = mount('#switch', PriceTierDisplayComponent);
            window.audit = mount('#switch', AuditLogTableComponent);
            window.tiers({tiers: ${JSON.stringify(tiers)}});
            window.audit({entries: [${JSON.stringify(entry)}], managementMode: true, showLevel: true});
          });
        `}});
      const chrome = await chromium.launch({executablePath: browser});
      try {
        const page = await chrome.newPage();
        const errors: string[] = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.setContent('<div id="angular"></div><div id="react"></div><div id="vue"></div><div id="switch"></div>');
        await page.addScriptTag({content: bundle.outputFiles[0].text});
        for (const id of ['angular', 'react', 'vue']) {
          const host = page.locator('#' + id);
          const table = host.getByRole('table', {name: 'Recent user activity'});
          await expect(host.locator('.baft-pattern-tiers strong')).toHaveText('Tiered pricing');
          await expect(host.locator('.baft-pattern-tiers small')).toContainText('1 more price');
          await expect(table).toBeVisible();
          if (id !== 'vue') {
            await host.getByRole('button', {name: 'Show all tiers'}).press('Space');
            await expect(host.locator('dd').last()).toHaveText('98,000 tomans');
            await expect(host.locator('.baft-pattern-tiers small')).toHaveCount(0);
            await host.getByLabel('Show event level').check();
            await host.getByLabel('Show management details').check();
            await expect(table).toContainText('Error (503)');
            await expect(table).toContainText('Workshop: Thread and Pattern');
          }
          await expect(table.getByRole('columnheader')).toHaveText(['User', 'Action', 'Level', 'Workspace', 'Result', 'Time']);
          assert.doesNotMatch(await host.innerHTML(), persian, id);
        }
        const host = page.locator('#switch');
        await expect(host.locator('dd').last()).toHaveText('۱۲٬۳۴۵');
        await expect(host.getByRole('table', {name: 'گزارش آخرین فعالیت کاربران'})).toContainText('هشدار');
        await page.evaluate(`tiers({locale:'en'}); audit({locale:'en'})`);
        await expect(host.locator('dd').last()).toHaveText('12,345');
        await expect(host.locator('time')).toHaveText(date('en-US'));
        assert.doesNotMatch(await host.innerHTML(), persian);
        await page.evaluate(`audit({isLoading:true, hasError:true})`);
        await expect(host.getByRole('status')).toContainText('Loading recent activity');
        await page.evaluate(`audit({isLoading:false})`);
        await expect(host.getByRole('button', {name: 'Retry'})).toBeVisible();
        await page.evaluate(`audit({hasError:false, entries:[]})`);
        await expect(host.getByRole('status')).toHaveText('No activity recorded yet.');
        await page.evaluate(`audit({locale:'fa'})`);
        await expect(host.getByRole('status')).toHaveText('هنوز فعالیتی ثبت نشده است');
        assert.deepEqual(errors, []);
      } finally { await chrome.close(); }
    } finally { await rm(dir, {recursive: true, force: true, maxRetries: 5}); }
  });
