import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { compileScript, parse } from 'vue/compiler-sfc';
import { componentsInCategory } from '../examples/component-catalog';
import { demos } from '../examples/vue-demos/feedback';
import * as feedback from '../vue/feedback';
import { browser, pressReferenceKey, waitFor, withChromiumBrowser } from './helpers/reference-browser';

const render = (node: ReturnType<typeof h>) => renderToString(createSSRApp({ render: () => node }));

test('Vue feedback implements every catalog export with a Vue component', () => {
  const rows = componentsInCategory('feedback');
  assert.equal(rows.length, Object.keys(demos).length);
  for (const { reactExport } of rows) {
    const component = feedback[reactExport as keyof typeof feedback];
    assert.equal(component?.name, reactExport);
    assert.equal(typeof (component as { setup?: unknown }).setup, 'function', reactExport);
  }
});

test('Vue feedback status and toast content renders on the server without DOM globals', async () => {
  const queue = new feedback.BaftToastQueue();
  queue.notify('<script>notice</script>', { duration: 0, title: 'Saved', variant: 'success' });
  const html = await render(h('main', [
    h(feedback.BaftSplash, null, { default: () => ['Starting…'] }),
    h(feedback.BaftLoadingBar, { label: 'Loading catalog' }),
    h(feedback.BaftSkeleton, { lines: 10000 }),
    h(feedback.BaftBusyIndicator, { busy: true, label: 'Saving' }, { default: () => h('button', 'Edit') }),
    h(feedback.DataState, { state: 'empty' }),
    h(feedback.BaftNotificationOutlet, { queue }),
    h(feedback.BaftMessageBox, { title: 'Message', message: '<strong>escaped</strong>', actions: [] }),
  ]));
  assert.match(html, /class="bf-shell-splash" role="status">Starting…/);
  assert.match(html, /<progress class="bf-shell-progress" aria-label="Loading catalog"><\/progress>/);
  assert.match(html, /aria-hidden="true">(?:<span><\/span>){12}<\/div>/);
  assert.match(html, /aria-busy="true" inert><button>Edit<\/button><\/div><div[^>]*role="status"><span>Saving/);
  assert.match(html, /هنوز اطلاعاتی وجود ندارد/);
  assert.match(html, /aria-live="polite"[^>]*><div[^>]*data-variant="success"/);
  assert.match(html, /&lt;script&gt;notice&lt;\/script&gt;/);
  assert.match(html, /<dialog[^>]+aria-label="Message"/);
  assert.match(html, /&lt;strong&gt;escaped&lt;\/strong&gt;.*<button[^>]*>تأیید<\/button>/);
});

const dialogDemos = ['dialog', 'message-box', 'confirm-dialog', 'notification-details-dialog',
  'setup-prerequisite-dialog', 'select-public-product-dialog'] as const;

test('each feedback demo renders and its SFC snippet compiles; dialogs start closed', async () => {
  const rows = componentsInCategory('feedback');
  assert.deepEqual(Object.keys(demos).sort(), rows.map(({ id }) => id).sort());
  for (const { id, reactExport } of rows) {
    const { component, code } = demos[id as keyof typeof demos];
    const { descriptor, errors } = parse(code, { filename: `${id}.vue` });
    assert.deepEqual(errors, [], id);
    assert.ok(descriptor.template?.content.includes(`<${reactExport}`), id);
    assert.ok(compileScript(descriptor, { id, inlineTemplate: true }).content, id);
    const html = await render(h(component));
    assert.match(html, /lang="fa" dir="rtl"/);
    if (dialogDemos.some(key => key === id)) {
      assert.match(html, /<button[^>]*type="button"/);
      assert.doesNotMatch(html, /<dialog\b/);
    }
  }
});
const browserFixture = `
  import { createApp, h, nextTick, ref, shallowRef } from 'vue';
  import * as ui from './vue/feedback';
  import { demos } from './examples/vue-demos/feedback';
  const host = document.querySelector('main');
  const trigger = document.querySelector('#trigger');
  const ensure = (condition, message) => { if (!condition) throw Error(message); };
  const search = (scope, selector) => scope.querySelector(selector);
  const button = (scope, text) => [...scope.querySelectorAll('button')].find(b => b.textContent.includes(text));
  const modal = () => search(host, 'dialog:modal');
  const expectFocus = (target, message) => ensure(document.activeElement === target, message);
  const replaceSearch = (value) => {
    const field = search(modal(), 'input[type=search]');
    field.value = value;
    field.dispatchEvent(new Event('input', { bubbles: true }));
    return nextTick();
  };

  globalThis.exerciseRegions = async () => {
    let retries = 0;
    const busy = ref(false), state = ref('ready'), autoFocus = ref(false), errors = ref([]);
    const app = createApp({ setup: () => () => h('div', [
      h(ui.BaftBusyIndicator, { busy: busy.value }, { default: () => h('button', { id: 'edit' }, 'Edit') }),
      h(ui.DataState, { state: state.value, onRetry: () => retries++ }),
      h(ui.BaftErrorSummary, { errors: errors.value, autoFocus: autoFocus.value }),
      h('input', { id: 'contact:ایمیل[0]' }),
    ]) });
    try {
      app.mount(host);
      const edit = search(host, '#edit');
      const status = search(host, '.bf-error-summary__status');
      ensure(!search(host, '.bf-state') && !status.textContent, 'ready state or empty summary');
      busy.value = true;
      state.value = 'loading';
      await nextTick();
      ensure(edit.parentElement.inert && search(host, '.bf-state').getAttribute('aria-busy') === 'true', 'busy semantics');
      trigger.focus(); edit.focus(); expectFocus(trigger, 'busy content could take focus');
      busy.value = false;
      state.value = 'error';
      errors.value = [{ message: 'Missing email', fieldId: 'contact:ایمیل[0]' }];
      await nextTick();
      ensure(search(host, '#edit') === edit && !edit.parentElement.inert, 'busy replaced the slot or left it inert');
      expectFocus(trigger, 'summary stole focus without opt-in');
      button(host, 'تلاش مجدد').click();
      ensure(retries === 1, 'data state retry');
      autoFocus.value = true;
      await nextTick();
      expectFocus(search(host, '.bf-error-summary'), 'summary did not autofocus');
      button(host, 'Missing email').click();
      const field = document.getElementById('contact:ایمیل[0]');
      expectFocus(field, 'literal field ID did not receive focus');
      errors.value = [{ message: 'Invalid email' }];
      await nextTick();
      expectFocus(field, 'updating a visible summary stole focus');
      ensure(status === search(host, '.bf-error-summary__status') && status.textContent.includes('Invalid email'), 'status not updated in place');
      errors.value = [];
      await nextTick();
      ensure(!search(host, '.bf-error-summary') && !status.textContent, 'clearing errors left stale markup');
    } finally { app.unmount(); }
  };

  function trackedQueue() {
    const queue = new ui.BaftToastQueue();
    const original = queue.subscribe;
    let active = 0;
    queue.subscribe = callback => {
      const stop = original(callback); active++;
      return () => { active--; stop(); };
    };
    return { queue, subscriptions: () => active };
  }
  globalThis.exerciseToasts = async () => {
    const a = trackedQueue(), b = trackedQueue();
    const current = shallowRef(a.queue);
    const app = createApp({ setup: () => () => h(ui.BaftNotificationOutlet, { queue: current.value, dismissLabel: 'Dismiss' }) });
    let acted = 0;
    app.mount(host);
    try {
      a.queue.notify('Undo deletion', { action: { label: 'Undo', run: () => {
        ensure(a.queue.snapshot().length === 0, 'action ran before removal'); acted++;
      } } });
      await nextTick();
      button(host, 'Undo').click();
      await nextTick();
      ensure(acted === 1 && !search(host, '.bf-notice'), 'toast action not reflected in outlet');
      b.queue.notify('Other queue', { duration: 0 });
      current.value = b.queue;
      await nextTick();
      a.queue.notify('Stale queue', { duration: 0 });
      await nextTick();
      ensure(a.subscriptions() === 0 && b.subscriptions() === 1 && !host.textContent.includes('Stale queue'), 'old queue still subscribed');
      ensure(host.textContent.includes('Other queue'), 'new queue snapshot was not rendered');
      search(host, '[aria-label=Dismiss]').click();
      await nextTick();
      ensure(!b.queue.snapshot().length && !search(host, '.bf-notice'), 'toast dismiss failed');
    } finally { app.unmount(); a.queue.clear(); b.queue.clear(); }
    ensure(b.subscriptions() === 0, 'toast subscription leaked after unmount');
  };

  const results = [];
  const opened = shallowRef(null);
  const options = shallowRef({});
  const products = [
    { id: 1, vendorKey: 'a', vendorName: 'North', name: 'Bolt', code: 'B-7', categoryName: 'Tools', priceLabel: 'private price', canViewPrice: false },
    { id: 1, vendorKey: 'b', vendorName: 'South', name: 'Washer', code: 'B-7' },
  ];
  function close(value) { results.push(value); opened.value = null; }
  globalThis.mountDialogs = () => {
    const app = createApp({ setup: () => () => opened.value ? h(opened.value, options.value, opened.value === ui.BaftDialog
      ? { default: () => h('button', { id: 'preferred', autofocus: true, type: 'button' }, 'Preferred') }
      : undefined) : null });
    app.mount(host);
    globalThis.unmountDialogs = () => app.unmount();
  };
  globalThis.openDialog = async name => {
    ensure(!modal(), 'a previous dialog is still modal');
    trigger.focus();
    results.length = 0;
    options.value = {
      BaftDialog: { title: 'Dialog', onDismiss: () => close('dismissed') },
      BaftMessageBox: { title: 'Message', message: 'Try again?', actions: [{ value: 'retry', label: 'Retry' }], onResult: close },
      ConfirmDialog: { data: {
        title: 'Confirm', message: 'Delete?', thresholdPercent: 0,
        codeChanges: [{ productId: 1, productName: 'Bolt', newCode: 'B-7' }],
        priceWarnings: [{ id: 1, name: 'Bolt', oldPrice: '10 ریال', newPrice: '12 ریال', increasePercent: 20 }],
      }, onResult: close },
      SetupPrerequisiteDialog: { detail: 'Branding required', requiredStep: 'branding', onSetup: close, onDismiss: () => close('dismissed') },
      NotificationDetailsDialog: { item: { id: '1', title: 'Shipment', message: '<strong>Ready</strong>', isRead: true, targetUrl: '/shipments' }, onNavigate: item => close(item.id), onDismiss: () => close('dismissed') },
      SelectPublicProductDialog: { products, hasMore: true, onSelect: p => close(p === products[0] ? p.name : 'wrong product'), onLoadMore: () => results.push('load more'), onRetry: () => results.push('retry'), onDismiss: () => close('dismissed') },
    }[name];
    opened.value = ui[name];
    await nextTick();
    const d = modal();
    ensure(d?.getAttribute('aria-label') && d.contains(document.activeElement), name + ': not opened/focused');
    trigger.focus();
    ensure(d.contains(document.activeElement), 'focus escaped the top layer');
  };
  globalThis.dialogResults = () => !search(host, 'dialog') && document.activeElement === trigger ? results.slice() : null;
  globalThis.exerciseDialog = async name => {
    const d = modal();
    if (name === 'BaftDialog') { expectFocus(search(d, '#preferred'), 'slot autofocus ignored'); button(d, 'بستن').click(); }
    if (name === 'BaftMessageBox') button(d, 'Retry').click();
    if (name === 'ConfirmDialog') {
      expectFocus(button(d, 'انصراف'), 'confirmation did not favor the safe action');
      ensure(d.textContent.includes('0٪') && d.querySelectorAll('table').length === 2, 'confirmation previews missing');
      button(d, 'حذف شود').click();
    }
    if (name === 'SetupPrerequisiteDialog') button(d, 'تکمیل راه‌اندازی').click();
    if (name === 'NotificationDetailsDialog') {
      ensure(!search(d, 'p strong') && search(d, 'p').textContent === '<strong>Ready</strong>', 'notice message treated as HTML');
      button(d, 'مشاهده بخش مرتبط').click();
    }
    if (name === 'SelectPublicProductDialog') {
      ensure(!button(d, 'Bolt') && !button(d, 'Washer'), 'did not start at suppliers');
      button(d, 'دریافت محصولات بیشتر').click();
      await replaceSearch(' nor ');
      ensure(button(d, 'North') && !button(d, 'South'), 'supplier filter');
      button(d, 'North').click();
      await nextTick();
      expectFocus(search(d, 'input[type=search]'), 'picker lost focus after supplier selection');
      await replaceSearch('none'); ensure(!button(d, 'Bolt'), 'product filter does not update');
      await replaceSearch(' b-7 ');
      ensure(button(d, 'Bolt') && !button(d, 'Washer') && !d.textContent.includes('private price'), 'picker leaked other vendor data or price');
      options.value = { ...options.value, errorMessage: 'Offline', isLoading: true };
      await nextTick();
      ensure(search(d, '[role=alert]')?.textContent.includes('Offline') && button(d, 'تلاش دوباره').disabled && !button(d, 'دریافت محصولات بیشتر'), 'error/loading guards');
      options.value = { ...options.value, isLoading: false };
      await nextTick();
      button(d, 'تلاش دوباره').click(); button(d, 'Bolt').click();
    }
    await nextTick();
  };
  globalThis.exerciseModalDemo = async id => {
    const app = createApp(demos[id].component);
    app.mount(host);
    try {
      const opener = search(host, 'button');
      ensure(!modal() && opener, id + ': missing closed state');
      opener.focus(); opener.click();
      await nextTick();
      const d = modal();
      ensure(d, id + ': opener did not mount dialog');
      const dismiss = (id === 'dialog' || id === 'notification-details-dialog' || id === 'select-public-product-dialog')
        ? button(d, 'بستن') : id === 'confirm-dialog' ? button(d, 'انصراف') : button(d, 'بعداً');
      dismiss.click();
      await nextTick();
      if (id === 'notification-details-dialog') {
        // The native close event follows form submission in a later task.
        await new Promise(resolve => d.addEventListener('close', resolve, { once: true }));
        await nextTick();
      }
      ensure(!modal() && search(host, '[role=status]').textContent.trim(), id + ': no visible dismissal result');
      expectFocus(opener, id + ': focus did not return to opener');
    } finally { app.unmount(); }
  };
  globalThis.closeDetailsByForm = () => search(modal(), 'form button').click();
`;

test('Vue feedback browser interactions: status, toast subscriptions, and all native dialogs', { skip: !browser && 'Set CHROME_BIN' }, async () => {
  const result = await build({ stdin: { resolveDir: process.cwd(), contents: browserFixture }, bundle: true, write: false, metafile: true });
  assert.ok(Object.keys(result.metafile!.inputs).every(path => !/(?:^|\/)(?:react(?:-dom)?|angular|@angular)\//.test(path)));
  await withChromiumBrowser(async ({ send, evaluate }) => {
    type BrowserResults = string | number | boolean | null;
    const command = async (expression: string) => {
      const response = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      assert.ok(!response.exceptionDetails, response.exceptionDetails?.exception?.description ?? response.exceptionDetails?.text);
      return response.result.value;
    };
    await evaluate('document.body.innerHTML = \'<button type="button" id="trigger">Open</button><main></main>\'');
    await evaluate(result.outputFiles[0].text);
    await command('exerciseRegions()');
    await command('exerciseToasts()');
    await evaluate('mountDialogs()');
    const expectClosed = async (values: BrowserResults[]) => assert.deepEqual(await waitFor('dialog close and opener focus', async () =>
      await evaluate('dialogResults()') ?? undefined), values);
    const scenarios: [string, BrowserResults[], BrowserResults][] = [
      ['BaftDialog', ['dismissed'], 'dismissed'], ['BaftMessageBox', ['retry'], null], ['ConfirmDialog', [true], false],
      ['SetupPrerequisiteDialog', ['branding'], 'dismissed'], ['NotificationDetailsDialog', ['1'], 'dismissed'],
      ['SelectPublicProductDialog', ['load more', 'retry', 'Bolt'], 'dismissed'],
    ];
    for (const [name, clickResult, escapeResult] of scenarios) {
      await command(`openDialog(${JSON.stringify(name)})`);
      await command(`exerciseDialog(${JSON.stringify(name)})`);
      await expectClosed(clickResult);
      await command(`openDialog(${JSON.stringify(name)})`);
      await pressReferenceKey(send, 'Escape');
      await expectClosed([escapeResult]);
    }
    await command('openDialog("NotificationDetailsDialog")');
    await evaluate('closeDetailsByForm()');
    await expectClosed(['dismissed']);
    await command('openDialog("BaftDialog")');
    await evaluate('document.querySelector("dialog:modal").close()');
    await expectClosed(['dismissed']);
    await command('openDialog("BaftDialog")');
    await evaluate('unmountDialogs()');
    await expectClosed([]);
    for (const id of dialogDemos) await command(`exerciseModalDemo(${JSON.stringify(id)})`);
  });
});
