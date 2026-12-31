import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftDatePicker, BaftDateRangePicker, BaftDateTimePicker, BaftTextEditor, BaftTimePicker} from '../vue/editing';
import {browser, waitFor, withChromiumBrowser} from './helpers/reference-browser';

const ssr = (render: () => ReturnType<typeof h>) => renderToString(createSSRApp({render}));

test('Vue calendar SSR uses shared Persian labels and canonical form values', async () => {
  const html = await ssr(() => h('div', [
    h(BaftDatePicker, {modelValue: '2025-03-20', name: 'date', firstControlId: 'delivery-date', error: 'Choose a date'}),
    h(BaftTimePicker, {defaultValue: '23:09', name: 'time', error: 'Choose a time'}),
    h(BaftDateRangePicker, {modelValue: {from: '2025-03-20', to: '2025-03-21'}, name: 'trip'}),
    h(BaftDateTimePicker, {modelValue: '2025-03-21T08:59', min: '2025-03-21T09:00', name: 'when'}),
  ]));
  for (const label of ['۱۴۰۳', 'اسفند', '۳۰', '۲۳', '۰۹']) assert.ok(html.includes(` selected>${label}</option>`));
  assert.match(html, /name="date" value="2025-03-20"/);
  assert.match(html, /name="time" value="23:09"/);
  assert.match(html, /name="trip\.from" value="2025-03-20"/);
  assert.match(html, /name="trip\.to" value="2025-03-21"/);
  assert.match(html, /aria-invalid="true"><legend>تاریخ و زمان/);
  assert.doesNotMatch(html, /2025-03-21T08:59/);
  const errors = Array.from(html.matchAll(/class="bf-calendar-error" id="([^"]+)"/g), match => match[1]);
  assert.equal(errors.length, 3);
  assert.equal(new Set(errors).size, errors.length);
  assert.match(html, /مقداری برابر یا پس از/);
  assert.ok(html.includes(`id="delivery-date" aria-invalid="true" aria-describedby="${errors[0]}"`));
});

test('Vue text editor renders an empty SSR host without exposing the HTML model', async () => {
  const html = await ssr(() => h(BaftTextEditor, {id: 'note', modelValue: '<p>Client-only note</p>'}));
  assert.equal(html, '<div id="note"></div>');
});

async function runInBrowser(contents: string) {
  const dir = await mkdtemp(join(tmpdir(), 'baft-vue-editing-'));
  try {
    const bundle = await build({stdin: {resolveDir: process.cwd(), loader: 'ts', contents: `
      import {createApp, h, nextTick, ref, shallowRef} from 'vue';
      import {BaftDatePicker, BaftTimePicker, BaftDateRangePicker, BaftDateTimePicker, BaftTextEditor} from './vue/editing';
      import {demos} from './examples/vue-demos/editing';
      import './styles/tokens.css';
      import './styles/calendar.css';
      import './styles/editor.css';
      const host = document.querySelector('main'), outside = document.getElementById('outside');
      function check(ok, message) { if (!ok) throw Error(message); }
      function same(actual, expected, message) {
        check(JSON.stringify(actual) === JSON.stringify(expected), message + ': ' + JSON.stringify(actual));
      }
      (async () => {
        ${contents}
        window.testResult = 'PASSED';
      })().catch(error => { window.testResult = error.stack || String(error); });
    `}, bundle: true, loader: {'.woff2': 'dataurl'}, metafile: true, outfile: join(dir, 'run.js')});
    assert.ok(Object.keys(bundle.metafile.inputs).every(path => !/(?:^|[/\\])(?:@angular|react|react-dom)(?:[/\\]|$)/.test(path)),
      'The Vue editing bundle must not bring in Angular or React');
    const page = join(dir, 'index.html');
    await writeFile(page, '<!doctype html><html lang="fa"><meta charset="utf-8"><link rel="stylesheet" href="run.css"><style>main{width:288px}</style><button id="outside">Outside</button><main></main><script src="run.js"></script>');
    await withChromiumBrowser(async ({send, evaluate}) => {
      await send('Emulation.setFocusEmulationEnabled', {enabled: true});
      await send('Page.navigate', {url: pathToFileURL(page).href});
      assert.equal(await waitFor('Vue editing tests', () => evaluate('window.testResult')), 'PASSED');
    });
  } finally {
    await rm(dir, {recursive: true, force: true, maxRetries: 10, retryDelay: 100});
  }
}

test('Vue pickers edit bounded civil values, track focus and submit only canonical values', {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
  await runInBrowser(`
    const pickers = [
      [BaftDatePicker, ['1403', '12', '30'], '2025-03-20', '2025-03-21', '2025-03-20'],
      [BaftTimePicker, ['23', '59'], '23:58', '23:59', '23:59'],
      [BaftDateTimePicker, ['1403', '12', '30', '23', '59'], '2025-03-20T23:58', '2025-03-20T23:59', '2025-03-20T23:59'],
      [BaftDateRangePicker, ['1403', '12', '30', '1404', '1', '1'], '2025-03-20', '2025-03-21', {from:'2025-03-20', to:'2025-03-21'}],
    ];
    for (const [Picker, values, min, max, expected] of pickers) {
      const model = shallowRef(null), disabled = ref(false), floor = ref(min), changes = [];
      let blurs = 0;
      const app = createApp({setup: () => () => h('form', h(Picker, {
        modelValue: model.value, min: floor.value, max, disabled: disabled.value,
        name: 'value', firstControlId: 'date-field', error: 'Check the date', onBlur: () => blurs++,
        'onUpdate:modelValue': next => { changes.push(next); model.value = next; },
      }))});
      app.mount(host);
      const selects = [...host.querySelectorAll('select')], form = host.querySelector('form');
      const selected = () => selects.map(select => select.value);
      const submitted = () => [...new FormData(form)];
      const choose = async (i, v) => {
        const select = selects[i];
        check([...select.options].some(option => option.value === v), 'Option out of bounds: ' + i + '/' + v);
        select.value = v;
        select.dispatchEvent(new Event('change', {bubbles: true}));
        await nextTick();
      };
      for (const direction of ['rtl', 'ltr']) {
        host.dir = direction;
        check(host.scrollWidth === host.clientWidth, 'Calendar overflows narrow ' + direction + ' layout');
        check(selects.every(select => getComputedStyle(select).direction === direction), 'Host direction not inherited');
      }
      const errorId = host.querySelector('.bf-calendar-error').id;
      check(selects[0].id === 'date-field' && selects.every(select => select.getAttribute('aria-describedby') === errorId), 'Error relationship');
      check(selects[0].options.length <= 3, 'First segment must respect bounds');
      for (const [i, value] of values.entries()) {
        await choose(i, value);
        if (i < values.length - 1) {
          same(changes, [], 'Partial input must not emit');
          check(submitted().every(([, v]) => v === ''), 'Partial input submitted');
          if (typeof expected === 'object' && i === 2) {
            check(![...selects[3].options].some(option => option.value === '1402'), 'End before start offered');
          }
        }
      }
      same(changes, [expected], 'Full selection must emit one canonical model');
      same(selected(), values, 'Accepted values remain selected');
      const entries = typeof expected === 'string' ? [['value', expected]] : [['value.from', expected.from], ['value.to', expected.to]];
      same(submitted(), entries, 'Canonical FormData');
      selects[0].focus(); selects[1].focus();
      same(blurs, 0, 'Internal focus should not emit blur');
      outside.focus();
      same(blurs, 1, 'Leaving the fieldset emits blur');
      disabled.value = true;
      await nextTick();
      check(selects.every(select => select.matches(':disabled')), 'Disabled fieldset');
      same(submitted(), [], 'Disabled form values omitted');
      await choose(0, '');
      same(changes, [expected], 'Disabled control must not clear');
      disabled.value = false;
      await nextTick();
      await choose(0, '');
      same(changes, [expected, null], 'Clearing one part clears the full value');
      same(selected(), values.map(() => ''), 'Other parts reset on clear');
      floor.value = 'bad bound';
      await nextTick();
      check(selects.every(select => select.disabled) && host.querySelector('fieldset').getAttribute('aria-invalid') === 'true', 'Invalid bounds');
      app.unmount();
    }
  `);
});

test('Vue datetime switches calendars without changing its bound minute or reusing a partial date', {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
  await runInBrowser(`
    const calendar = ref('jalali'), model = ref('2025-03-20T12:30'), changes = [];
    const app = createApp({setup: () => () => h('form', h(BaftDateTimePicker, {
      calendar: calendar.value, modelValue: model.value, min: '2025-02-28T09:15', max: '2025-03-21', name: 'when',
      'onUpdate:modelValue': value => { model.value = value; changes.push(value); },
    }))});
    app.mount(host);
    const selects = [...host.querySelectorAll('select')];
    const selected = () => selects.map(select => select.value);
    const choose = async (i, value) => {
      selects[i].value = value;
      selects[i].dispatchEvent(new Event('change', {bubbles: true}));
      await nextTick();
    };
    same(selected(), ['1403','12','30','12','30'], 'Jalali');
    calendar.value = 'gregorian'; await nextTick();
    same(selected(), ['2025','3','20','12','30'], 'Gregorian');
    same(selects[1].selectedOptions[0].textContent, 'مارس', 'Persian is the default locale');
    check(!host.querySelector('button'), 'Clear button is opt-in');
    await choose(1,'2');
    same(selected().slice(0,3), ['2025','2',''], 'Bounded draft');
    same(changes, [], 'Bounded draft must not emit');
    same([...new FormData(host.querySelector('form'))], [['when','2025-03-20T12:30']], 'Draft must preserve committed FormData');
    calendar.value = 'islamic-civil'; await nextTick();
    same(selected(), ['1446','9','20','12','30'], 'Civil Hijri restores the committed model');
    same(changes, [], 'No update on calendar change');
    same([...new FormData(host.querySelector('form'))], [['when','2025-03-20T12:30']], 'Gregorian form data');
    await choose(2, '21');
    same(changes, ['2025-03-21T12:30'], 'Changing a civil Hijri day emits the matching Gregorian day');
    calendar.value = 'jalali'; await nextTick();
    same(selected(), ['1404','1','1','12','30'], 'Back to Jalali');
    same(changes.length, 1, 'Switching back does not emit');
    app.unmount();
  `);
});

test('Vue datetime localizes English controls and clears a bounded native form without submitting', {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
  await runInBrowser(`
    const min = '2025-03-20T09:08', max = '2025-03-20T09:09';
    const model = ref(min), changes = [];
    let submits = 0;
    const app = createApp({setup: () => () => h('form', {onSubmit: event => { event.preventDefault(); submits++; }}, h(BaftDateTimePicker, {
      calendar: 'gregorian', locale: 'en', clearable: true, min, max, modelValue: model.value, name: 'when',
      'onUpdate:modelValue': value => { model.value = value; changes.push(value); },
    }))});
    app.mount(host);
    const form = host.querySelector('form'), selects = [...form.querySelectorAll('select')];
    const submitted = () => [...new FormData(form)];
    same(selects.map(select => select.labels[0].textContent.replace(select.textContent, '').trim()), ['Year','Month','Day','Hour','Minute'], 'English labels');
    same(selects.map(select => select.selectedOptions[0].textContent.trim()), ['2025','March','20','09','08'], 'English options at inclusive minimum');
    same(submitted(), [['when', min]], 'Initial form value');
    const minute = selects[4];
    same([...minute.options].map(option => option.value).filter(Boolean), ['8','9'], 'Inclusive minute bounds');
    minute.value = '9';
    minute.dispatchEvent(new Event('change', {bubbles: true}));
    await nextTick();
    same(changes, [max], 'Inclusive maximum commits');
    same(submitted(), [['when', max]], 'Form submits the new commit');
    const clear = form.querySelector('button');
    same((clear?.getAttribute('aria-label') ?? clear?.textContent)?.trim(), 'Clear date and time', 'Clear button name');
    same(clear.type, 'button', 'Clear button type');
    clear.click();
    await nextTick();
    same(changes, [max, null], 'Clear emits null once');
    same([...form.querySelectorAll('select')].map(select => select.value), ['', '', '', '', ''], 'Clear resets every field');
    same(submits, 0, 'Clear does not submit');
    same(submitted(), [['when', '']], 'Cleared form value');
    app.unmount();
  `);
});

test('Vue pickers preserve range drafts across equivalent props and restore rejected controlled selection', {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
  await runInBrowser(`
    const range = ref({from: '2025-03-22', to: '2025-04-21'}), min = ref('2025-03-20'), changes = [];
    const app = createApp({setup: () => () => h('div', [
      h(BaftDateRangePicker, {modelValue: range.value, min: min.value, 'onUpdate:modelValue': value => changes.push(value)}),
      h(BaftTimePicker, {defaultValue: '09:30', 'onUpdate:modelValue': value => changes.push(value)}),
    ])});
    app.mount(host);
    const selects = [...host.querySelectorAll('select')];
    const choose = async (i, v) => {
      selects[i].value = v;
      selects[i].dispatchEvent(new Event('change', {bubbles: true}));
      await nextTick();
    };
    await choose(1, '2');
    same(selects.slice(0, 3).map(select => select.value), ['1404', '2', ''], 'Incompatible day reset in draft');
    range.value = {...range.value};
    await nextTick();
    same(selects.slice(0, 3).map(select => select.value), ['1404', '2', ''], 'Equivalent range must preserve the draft');
    min.value = '2025-03-21';
    await nextTick();
    same(selects.slice(0, 3).map(select => select.value), ['1404', '1', '2'], 'New bounds must clear draft');
    await choose(2, '1');
    same(changes, [{from:'2025-03-21',to:'2025-04-21'}], 'Valid edit emitted to parent');
    same(selects[2].value, '2', 'Rejected edit restored');
    await choose(7, '42');
    same(changes.at(-1), '09:42', 'Uncontrolled edit emitted');
    same(selects[7].value, '42', 'Uncontrolled edit retained');
    app.unmount();
  `);
});

test('Vue editor uses the shared sanitizer and toolbar, and reconciles controlled HTML without losing selection', {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
  await runInBrowser(`
    const state = shallowRef({modelValue: '<p onclick="no()"><strong>alpha</strong><a href="javascript:no()"> beta</a></p>',
      toolbar: ['bold', 'link'], labels: {bold: 'Emphasis'}, label: 'Order note'});
    let changes = [], blurs = 0, accept = true;
    const app = createApp({setup: () => () => h(BaftTextEditor, {
      ...state.value, onBlur: () => blurs++, 'onUpdate:modelValue': html => {
        changes.push(html);
        if (accept) state.value = {...state.value, modelValue: html};
      },
    })});
    app.mount(host);
    const area = host.querySelector('[role=textbox]'), bold = host.querySelector('[data-action=bold]');
    same(area.innerHTML, '<p><strong>alpha</strong> beta</p>', 'Initial HTML sanitization');
    same(area.getAttribute('aria-label'), 'Order note', 'Visible label accessible name');
    same(bold.title, 'Emphasis', 'Custom toolbar label');
    same(changes, [], 'Prop writes must not emit');
    area.focus();
    const selection = getSelection(), strong = area.querySelector('strong');
    selection.selectAllChildren(strong); selection.collapseToEnd();
    check(document.execCommand('insertText', false, '!'), 'Native edit failed');
    await nextTick();
    await nextTick();
    same(changes, ['<p><strong>alpha!</strong> beta</p>'], 'Sanitized model emission');
    check(strong === area.querySelector('strong') && selection.anchorNode === strong.firstChild, 'Accepted update replaced editable nodes or lost the caret');
    accept = false;
    document.execCommand('insertText', false, '?');
    await nextTick();
    same(area.innerHTML, changes[0], 'Rejected edit should restore the model');
    area.focus(); bold.focus();
    same(blurs, 0, 'Moving into editor toolbar emitted blur');
    outside.focus();
    same(blurs, 1, 'Leaving editor did not emit blur');
    state.value = {...state.value, modelValue: null, readOnly: true};
    await nextTick();
    check(!area.isContentEditable && bold.disabled && !area.innerHTML, 'Readonly and null reset');
    same(changes.length, 2, 'External reset must not emit');
    state.value = {...state.value, readOnly: false, disabled: true, showToolbar: false};
    await nextTick();
    check(area.tabIndex === -1 && area.getAttribute('aria-disabled') === 'true', 'Disabled semantics');
    check(host.querySelector('.bf-editor-tools').hidden, 'Show toolbar option');
    app.unmount();
    check(!host.childNodes.length && !area.isConnected, 'Editor cleanup');
    const local = createApp({setup: () => () => h(BaftTextEditor, {defaultValue: '<b>local</b>'})});
    local.mount(host);
    const localArea = host.querySelector('[role=textbox]');
    localArea.focus(); selection.selectAllChildren(localArea); selection.collapseToEnd();
    document.execCommand('insertText', false, '!');
    await nextTick();
    same(localArea.textContent, 'local!', 'Uncontrolled HTML retained');
    selection.selectAllChildren(localArea);
    host.querySelector('[data-action=italic]').click();
    check(localArea.querySelector('i')?.textContent === 'local!', 'Core toolbar should format the current selection');
    local.unmount();
  `);
});

test('Vue editing demos expose SFC snippets and mount with live state', {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
  await runInBrowser(`
    same(Object.keys(demos).sort(), ['availability-picker', 'date-calendar', 'date-picker', 'date-range-picker', 'date-range-presets', 'date-time-picker', 'date-time-range-picker', 'duration-picker', 'text-editor', 'time-picker', 'time-range-picker', 'time-zone-picker', 'weekday-picker'], 'Demo keys');
    for (const {code} of Object.values(demos)) {
      check(code.includes('<script setup lang="ts">') && code.includes("from '../baft-ui/vue'"), 'SFC imports the Vue editing adapter');
      check(code.slice(code.indexOf('<template>')).includes('v-model='), 'SFC uses v-model');
    }
    for (const [id, demo] of Object.entries(demos)) {
      const app = createApp(demo.component);
      app.mount(host);
      if (id === 'weekday-picker') {
        host.querySelector('.bf-weekdays__footer button').click(); await nextTick();
        same(host.querySelectorAll('input:checked').length, 7, 'Select all updates weekdays');
      } else if (id === 'duration-picker') {
        const select = host.querySelector('select'); select.value = '60';
        select.dispatchEvent(new Event('change', {bubbles:true})); await nextTick();
        same(select.value, '60', 'Duration selection updates');
      } else if (id === 'date-range-presets') {
        host.querySelector('input[value=today]').click(); await nextTick();
        same(host.querySelector('[role=status] bdi').textContent, '2026-04-06 – 2026-04-06', 'Preset updates the range');
      } else if (id === 'time-zone-picker') {
        const select = host.querySelector('select'); select.value = 'UTC';
        select.dispatchEvent(new Event('change', {bubbles:true})); await nextTick();
        same(select.value, 'UTC', 'Time zone selection updates');
      } else if (id === 'availability-picker') {
        const slots = host.querySelectorAll('input[type=radio]');
        same(slots.length, 3, 'Availability shows three times');
        check(slots[1].disabled, 'Unavailable time is disabled');
        slots[0].click(); await nextTick();
        check(slots[0].checked, 'Availability selects a time');
      } else if (id === 'text-editor') {
        const area = host.querySelector('[role=textbox]'), output = host.querySelector('pre code');
        check(output.textContent.includes('<strong>'), 'Initial HTML must be shown as code');
        area.focus(); getSelection().selectAllChildren(area);
        document.execCommand('insertText', false, 'updated note');
        await nextTick();
        same(output.textContent, '<p>updated note</p>', id + ': live HTML');
      } else if (id === 'date-calendar') {
        const output = host.querySelector('[role=status] bdi');
        same(output.textContent, '2025-03-21', 'Calendar initial model');
        host.querySelector('.bf-calendar-clear').click();
        await nextTick();
        same(output.textContent, 'null', 'Calendar clear updates the demo model');
      } else {
        const select = host.querySelector('.bf-calendar select'), output = host.querySelector('[role=status] bdi');
        if (id === 'date-time-picker') {
          const display = host.querySelector('.ref-docs-calendar-setting select'), original = output.textContent;
          same(select.value, '1404', 'Default demo uses Jalali');
          display.value = 'gregorian';
          display.dispatchEvent(new Event('change', {bubbles: true}));
          await nextTick();
          same(select.value, '2025', 'Demo can switch to Gregorian');
          same(output.textContent, original, 'Demo switch preserves the model');
        }
        check(output.textContent && output.textContent !== 'null', id + ': initial model');
        select.value = '';
        select.dispatchEvent(new Event('change', {bubbles: true}));
        await nextTick();
        same(host.querySelector('[role=status] bdi').textContent, 'null', id + ': clear updates the demo model');
      }
      app.unmount();
    }
  `);
});
