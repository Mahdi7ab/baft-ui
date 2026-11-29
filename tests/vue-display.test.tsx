import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {createSSRApp, h, type VNode} from 'vue';
import {compileScript, parse} from 'vue/compiler-sfc';
import {renderToString} from 'vue/server-renderer';
import {componentsInCategory} from '../examples/component-catalog';
import {demos} from '../examples/vue-demos/display';
import * as display from '../vue/display';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

const {
  ActionCard, BaftAccordion, BaftAvatar, BaftCapacityMeter, BaftCard, BaftChip, BaftCountBadge,
  BaftKeyHint, BaftRecordDetails, BaftTimeline, StatCard, StatusBadge, WidgetShell,
} = display;
const render = (node: VNode) => renderToString(createSSRApp(() => node));

const items = [
  {id: 'delivery', label: 'زمان تحویل', content: 'نوبت صبح'},
  {id: 'address', label: 'نشانی تحویل', content: 'انبار مرکزی'},
];
const events = [
  {id: 'delivery', title: 'تحویل', dateTime: '2026-03-25T08:00:00+03:30', timeLabel: 'ساعت ۸', description: 'تحویل به گیرنده'},
  {id: 'registered', title: 'ثبت', dateTime: '2026-03-24T08:00:00+03:30'},
];

test('all Display catalog exports have mountable RTL Vue demos and compilable SFC snippets', async () => {
  const catalog = componentsInCategory('display');
  assert.deepEqual(Object.keys(display).sort(), catalog.map(entry => entry.reactExport).sort());
  assert.deepEqual(Object.keys(demos).sort(), catalog.map(entry => entry.id).sort());
  for (const {id, reactExport} of catalog) {
    const {code, component} = demos[id as keyof typeof demos];
    assert.equal(display[reactExport as keyof typeof display].name, reactExport);
    const parsed = parse(code, {filename: `${id}.vue`});
    assert.deepEqual(parsed.errors, [], id);
    assert.match(compileScript(parsed.descriptor, {id, inlineTemplate: true}).content, new RegExp(`\\b${reactExport}\\b`));
    const markup = await render(h(component));
    assert.match(markup, /dir="rtl" lang="fa"/, id);
    assert.match(markup, /class="bf-/, id);
  }
});

test('capacity and count validate bounds, while the displayed chord stays LTR', async () => {
  assert.match(await render(h(BaftKeyHint, {label: 'ذخیره', keys: ['Ctrl', '+', 'S']})),
    /<bdi dir="ltr"><kbd>Ctrl<\/kbd> \+ <kbd>\+<\/kbd> \+ <kbd>S<\/kbd><\/bdi>/);
  for (const [value, max, expectedValue, expectedMax] of [[150, 80, 80, 80], [-5, 80, 0, 80], [NaN, 0, 0, 100], [12, Infinity, 12, 100]]) {
    const markup = await render(h(BaftCapacityMeter, {label: 'ظرفیت', value, max}));
    assert.match(markup, new RegExp(`<meter min="0" max="${expectedMax}" value="${expectedValue}" aria-label="ظرفیت"`));
    assert.match(markup, new RegExp(`<bdi>${expectedValue} / ${expectedMax}</bdi>`));
  }
  for (const count of [0, -1, 1.5, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.doesNotMatch(await render(h(BaftCountBadge, {count})), /bf-count-badge/);
  }
  assert.match(await render(h(BaftCountBadge, {count: 0, showZero: true})), /bf-count-value">0</);
  assert.match(await render(h(BaftCountBadge, {count: 104, max: 10})),
    /<bdi aria-hidden="true">10\+<\/bdi><span class="bf-count-value">104<\/span>/);
  assert.match(await render(h(BaftCountBadge, {count: 104, max: -1})), /aria-hidden="true">104</);
});

test('presentation and widget primitives expose the intended semantics and slot boundaries', async () => {
  assert.match(await render(h(BaftAvatar, {name: '  سارا رضایی'})), /<span[^>]*role="img"><span aria-hidden="true">سر<\/span>/);
  assert.match(await render(h(BaftAvatar, {name: 'سارا رضایی', onAvatarClick: () => {}})), /<button[^>]*aria-label="سارا رضایی"[^>]*type="button"/);
  assert.doesNotMatch(await render(h(BaftChip, {text: 'تهران'})), /<button/);
  assert.match(await render(h(BaftChip, {text: 'تهران', appearance: 'outlined', disabled: true, onRemove: () => {}})),
    /data-appearance="outlined".*<button[^>]*disabled[^>]*aria-label="حذف تهران"/);
  assert.match(await render(h(StatusBadge, {label: 'آماده', tone: 'success'}, {icon: () => h('svg')})),
    /data-tone="success"><span aria-hidden="true">(?:<!--\[-->)?<svg/);
  assert.match(await render(h(BaftCard, {cardTitle: 'ارسال', class: 'consumer'}, {default: () => h('p', '0930')})),
    /<section class="bf-presentation-card consumer"><h2>ارسال<\/h2>.*<p>0930<\/p>/);
  assert.match(await render(h(ActionCard, {title: 'سفارش', href: '#orders'})), /<a class="bf-action" href="#orders"/);
  assert.match(await render(h(ActionCard, {title: 'سفارش', href: '#orders', disabled: true})), /<button[^>]*type="button" disabled/);
  assert.match(await render(h(StatCard, {title: 'سفارش', value: 0, unit: 'مورد'})), /bf-value">0<\/strong> مورد/);
  assert.match(await render(h(StatCard, {title: 'سفارش', value: null})), /bf-value">—<\/strong>/);
  const shellSlots = {
    actions: () => h('span', 'ACTION'), default: () => h('p', 'BODY'), footer: () => h('p', 'FOOTER'),
  };
  assert.match(await render(h(WidgetShell, {title: 'گزارش'}, shellSlots)), /<header>.*ACTION.*<\/header>.*BODY.*<footer>.*FOOTER/);
  const loading = await render(h(WidgetShell, {title: 'گزارش', state: 'loading'}, shellSlots));
  assert.match(loading, /ACTION.*aria-busy="true"><strong role="status">در حال دریافت اطلاعات</);
  assert.doesNotMatch(loading, /BODY|FOOTER|<button/);
  assert.match(await render(h(WidgetShell, {title: 'گزارش', state: 'empty'})), /هنوز اطلاعاتی وجود ندارد/);
  const error = await render(h(WidgetShell, {title: 'گزارش', state: 'error', stateTitle: 'خطای گزارش',
    onRetry: () => {}, retryLabel: 'بارخوانی', description: 'داده موجود نیست.'}));
  assert.match(error, /خطای گزارش.*داده موجود نیست.*<button[^>]*>بارخوانی<\/button>/);
});

test('accordion normalizes initial IDs and record views retain semantic structure and source order', async () => {
  const openCount = (markup: string) => (markup.match(/<details[^>]+\bopen(?= |>)/g) ?? []).length;
  const options = {items, label: ' جزئیات ', defaultOpenIds: ['missing', 'address', 'delivery', 'delivery']};
  const accordion = await render(h(BaftAccordion, options, {panel: ({item}: {item: display.BaftAccordionItem}) => h('em', [item.content])}));
  assert.equal(openCount(accordion), 1);
  assert.match(accordion, /role="group" aria-label="جزئیات"/);
  assert.match(accordion, /data-baft-accordion-id="delivery" name="[^"]+" open><summary/);
  assert.match(accordion, /<em>نوبت صبح<\/em>/);
  const multiple = await render(h(BaftAccordion, {...options, label: ' ', multiple: true}));
  assert.equal(openCount(multiple), 2);
  assert.doesNotMatch(multiple, /role="group"| name=/);

  const details = await render(h(BaftRecordDetails, {missingValue: '—', fields: [
    {label: 'مانده', value: 0}, {label: 'نام', value: '<همکار>'},
    {label: 'نشانی', value: '  '}, {label: 'زمان', value: null}, {label: 'کد'},
  ]}));
  assert.match(details, /<dl.*<dt>مانده<\/dt><dd><bdi>0<\/bdi><\/dd>/);
  assert.match(details, /&lt;همکار&gt;/);
  assert.equal(details.match(/<bdi>—<\/bdi>/g)?.length, 3);
  assert.match(await render(h(BaftRecordDetails)), /جزئیاتی برای نمایش وجود ندارد/);
  const timeline = await render(h(BaftTimeline, {events}));
  assert.match(timeline, /<ol[^>]*role="list".*<li.*<time datetime="2026-03-25T08:00:00\+03:30"><bdi>ساعت ۸<\/bdi><\/time>/);
  assert.match(timeline, /تحویل به گیرنده.*<time datetime="2026-03-24T08:00:00\+03:30"><bdi>2026-03-24T08:00:00\+03:30<\/bdi>/);
  assert.match(await render(h(BaftTimeline, {label: 'رویدادها', emptyMessage: 'خالی'})), /aria-label="رویدادها".*>خالی</);
});

test('Vue display bundle uses no React or Angular runtime and interactions use native controls', {
  timeout: 60_000,
}, async t => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-vue-display-'));
  try {
    const bundle = await build({
      stdin: {resolveDir: resolve('.'), contents: `
        import {createApp, h, ref} from 'vue';
        import {ActionCard, BaftAccordion, BaftAvatar, BaftChip, BaftTimeline, WidgetShell} from './vue/display';
        import {demos} from './examples/vue-demos/display';
        import './styles/vue.css';
        const items = ${JSON.stringify(items)}, events = ${JSON.stringify(events)};
        const itemsRef = ref(items), list = ref(events), defaultIds = ref(['delivery']), multiple = ref(false);
        const clickable = ref(false), disabled = ref(false), imageUrl = ref('data:image/png,broken');
        const ready = ref(false), counts = {avatar: 0, remove: 0, activate: 0, retry: 0}, changes = [];
        const image = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12"/>');
        createApp({ setup: () => () => h('main', {dir: 'rtl', lang: 'fa'}, [
          h(BaftAvatar, {id: 'avatar', name: 'سارا رضایی', imageUrl: imageUrl.value,
            onAvatarClick: clickable.value ? () => counts.avatar++ : undefined}),
          h(BaftChip, {id: 'chip', text: 'تهران', disabled: disabled.value, onRemove: () => counts.remove++}),
          h(ActionCard, {id: 'action', title: 'بررسی', disabled: disabled.value, onActivate: () => counts.activate++}),
          h(WidgetShell, {id: 'widget', title: 'گزارش', state: ready.value ? 'ready' : 'error',
            onRetry: () => { counts.retry++; ready.value = true; }}, {
            default: () => h('p', 'BODY'), footer: () => h('p', 'FOOTER'),
          }),
          h(BaftAccordion, {id: 'primary', label: 'جزئیات', items: itemsRef.value, multiple: multiple.value,
            defaultOpenIds: defaultIds.value, onOpenChange: ids => changes.push(ids)}, {
            panel: ({item}) => item.id === 'delivery' ? h(BaftAccordion, {id: 'nested', items}) : item.content,
          }),
          h(BaftAccordion, {id: 'sibling', items, defaultOpenIds: ['delivery']}),
          h(BaftTimeline, {id: 'timeline', events: list.value}),
          h('div', {id: 'demos'}, Object.entries(demos).map(([id, {component}]) =>
            h(component, {key: id, 'data-demo': id}))),
        ]) }).mount('#fixture');
        const query = selector => document.querySelector(selector);
        const open = () => Array.from(document.querySelectorAll('#primary > details[open]'), element => element.dataset.baftAccordionId);
        const node = query('#timeline li');
        window.displayFixture = {
          counts, changes, query, open,
          updateAvatar: () => { clickable.value = true; imageUrl.value = image; },
          disable: () => { disabled.value = true; },
          reverse: () => { list.value = list.value.slice().reverse(); itemsRef.value = itemsRef.value.slice().reverse(); defaultIds.value = ['address']; },
          sameTimelineNode: () => node === query('#timeline li:last-child'),
          allowMultiple: () => { multiple.value = true; },
          singleMode: () => { multiple.value = false; },
        };
      `}, bundle: true, outfile: join(dir, 'fixture.js'), metafile: true, loader: { '.woff2': 'file' },
      define: {'process.env.NODE_ENV': '"production"'},
    });
    const inputs = Object.keys(bundle.metafile.inputs);
    assert.ok(inputs.some(path => path.includes('@vue/runtime-dom')));
    assert.ok(inputs.every(path => !/(^|[\\/])(?:react(?:-dom)?|angular|@angular)([\\/]|$)/.test(path)), inputs.join('\n'));

    await t.test('native disclosure keyboard, reactive controls, card retry and timeline identity', {
      skip: !browser && 'Set CHROME_BIN to run',
    }, async () => {
      const fixture = join(dir, 'fixture.html');
      await writeFile(fixture, `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="fixture.css">
        <div id="fixture"></div><script src="fixture.js"></script>`);
      await withChromiumBrowser(async ({evaluate, send}) => {
        await send('Page.navigate', {url: pathToFileURL(fixture).href});
        await waitFor('Vue display fixture', () => evaluate('window.displayFixture ? true : undefined'));
        const check = (expression: string) => evaluate(`(() => { const {query, open, counts, changes} = window.displayFixture; return (${expression}); })()`);
        const click = (selector: string) => check(`query(${JSON.stringify(selector)}).click()`);
        const openState = () => check('open()');
        assert.equal(await check('query("#demos").children.length'), componentsInCategory('display').length);
        await check(`(() => {
          const select = query('[data-demo=chart] select');
          select.value = 'donut';
          select.dispatchEvent(new Event('change', {bubbles: true}));
        })()`);
        await waitFor('interactive Vue donut', async () => await check(`query('[data-demo=chart] .bf-chart').dataset.type === 'donut'`) || undefined);
        assert.equal(await check(`query('[data-demo=chart] .bf-chart').querySelectorAll('[data-mark=slice]').length`), 6);
        assert.equal(await check('query("[data-demo=widget-shell] footer")?.textContent.includes("گزارش آزمایشی")'), true);
        await waitFor('broken image fallback', async () => await check('query("#avatar").textContent === "سر"') || undefined);
        assert.equal(await check('query("#avatar").tagName'), 'SPAN');
        await evaluate('displayFixture.updateAvatar()');
        await waitFor('replacement image', async () => await check('query("#avatar img")?.naturalWidth === 12') || undefined);
        assert.equal(await check('query("#avatar").tagName'), 'BUTTON');
        await click('#avatar');
        await click('#chip button');
        await click('#action');
        await click('#widget .bf-state button');
        assert.deepEqual(await check('counts'), {avatar: 1, remove: 1, activate: 1, retry: 1});
        await waitFor('ready widget', async () => await check('query("#widget footer")?.textContent === "FOOTER"') || undefined);
        await evaluate('displayFixture.disable()');
        assert.equal(await check('query("#chip button").disabled && query("#action").disabled'), true);
        await click('#chip button');
        await click('#action');
        assert.deepEqual(await check('counts'), {avatar: 1, remove: 1, activate: 1, retry: 1});

        assert.deepEqual(await openState(), ['delivery']);
        assert.deepEqual(await check('changes'), []);
        await check('query("#primary > details:first-child > summary").focus()');
        await pressReferenceKey(send, 'Tab');
        assert.equal(await check('document.activeElement.parentElement.dataset.baftAccordionId'), 'delivery');
        assert.equal(await check('document.activeElement.closest(".bf-accordion").id'), 'nested');
        await pressReferenceKey(send, 'Enter');
        assert.deepEqual(await openState(), ['delivery']);
        await check('query("#primary > details:last-child > summary").focus()');
        await pressReferenceKey(send, ' ');
        await waitFor('accordion change event', async () => (await check('changes.length')) === 1 || undefined);
        assert.deepEqual(await openState(), ['address']);
        assert.equal(await check('query("#sibling > details").open'), true);
        assert.notEqual(await check('query("#primary > details").name'), await check('query("#nested > details").name'));
        await evaluate('displayFixture.reverse()');
        assert.deepEqual(await openState(), ['address']);
        assert.equal(await evaluate('displayFixture.sameTimelineNode()'), true);
        await evaluate('displayFixture.allowMultiple()');
        await click('#primary > details:last-child > summary');
        await waitFor('accordion multiple change', async () => (await check('changes.length')) === 2 || undefined);
        assert.deepEqual(await openState(), ['address', 'delivery']);
        assert.deepEqual(await check('changes'), [['address'], ['address', 'delivery']]);
        await evaluate('displayFixture.singleMode()');
        await waitFor('accordion regrouping change', async () => (await check('changes.length')) === 3 || undefined);
        assert.equal((await openState()).length, 1);
        assert.deepEqual((await check('changes')).at(-1), await openState());

        const summary = 'query("#primary > details > summary")';
        assert.equal(await check(`getComputedStyle(${summary}).direction`), 'rtl');
        assert.ok(await check(`${summary}.getBoundingClientRect().height >= 44`));
        const light = await check('getComputedStyle(query("#primary")).backgroundColor');
        await evaluate('document.querySelector("main").dataset.theme = "dark"');
        assert.notEqual(await check('getComputedStyle(query("#primary")).backgroundColor'), light);
      });
    });
  } finally {
    await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
  }
});
