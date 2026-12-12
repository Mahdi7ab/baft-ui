import assert from 'node:assert/strict';
import test from 'node:test';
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
