import assert from 'node:assert/strict';
import {pressReferenceKey, waitFor, type withChromiumBrowser} from '../../helpers/reference-browser';

type Session = Parameters<Parameters<typeof withChromiumBrowser>[0]>[0];

export async function exerciseAngularCalendarForms({send, evaluate}: Session) {
  for (const [kind, initial] of [['time', '09:30'], ['datetime', '2025-03-20T09:30']] as const) {
    const host = `[data-host-calendar="${kind}"]`;
    const trigger = host + ' .bf-date-picker__trigger';
    const field = (index: number) => `document.querySelectorAll('${host} .bf-calendar-time-fields select')[${index}]`;
    const click = (selector: string) => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
    const action = (name: string) => click(`${host} [data-action="${name}"]`);
    const choose = (index: number, value: string) => evaluate(`(() => {
      const field = ${field(index)};
      if (!field || field.disabled || ![...field.options].some(option => option.value === '${value}')) throw Error('Unavailable time option');
      field.value = '${value}'; field.dispatchEvent(new Event('change', {bubbles:true}));
    })()`);
    const state = (message: string, value: string, status = 'VALID', pristine = 'true') => waitFor(`${kind}: ${message}`, async () =>
      await evaluate(`(() => {const o = document.querySelector('${host} output'); return o.textContent.trim() === '${value}' && o.dataset.status === '${status}' && o.dataset.pristine === '${pristine}';})()`) || undefined);
    const open = async () => {
      await click(trigger);
      await waitFor('time controls render', async () => await evaluate(`!!${field(0)}`) || undefined);
    };
    await state('initial value', initial);
    await open();
    await evaluate(`${field(0)}.focus()`);
    await pressReferenceKey(send, 'Tab');
    assert.equal(await evaluate(`document.activeElement === ${field(1)}`), true);
    assert.equal(await evaluate(`document.querySelector('${host} output').dataset.touched`), 'false');
    await choose(1, '31');
    await state('draft does not emit', initial);
    await evaluate(`document.querySelector('${host} .bf-calendar-apply').focus()`);
    await pressReferenceKey(send, 'Escape');
    await waitFor('Escape closes the calendar', async () => await evaluate(`!${field(0)}`) || undefined);
    await open();
    assert.equal(await evaluate(`${field(1)}.value`), '30');
    await action('disable');
    await state('disable closes picker', initial, 'DISABLED');
    assert.equal(await evaluate(`document.querySelector('${trigger}').matches(':disabled') && !${field(0)}`), true);
    await action('disable');
    await state('enable restores value', initial);
    await action('min');
    await state('raised minimum invalidates existing value', initial, 'INVALID');
    assert.equal(await evaluate(`(() => {const el = document.querySelector('${trigger}'); return el.getAttribute('aria-invalid') === 'true' && document.getElementById(el.getAttribute('aria-describedby'))?.textContent.includes('Choose a value at or after');})()`), true);
    await action('min');
    await state('restored minimum validates existing value', initial);
    await action('reset');
    await state('reset clears the form', 'No value');
    await open();
    if (kind === 'datetime') await click(host + ' .bf-date-picker__days button[tabindex="0"]');
    await choose(0, '9');
    await state('incomplete edit is local', 'No value');
    await action('reset');
    await waitFor('outside action dismisses the inline calendar', async () => await evaluate(`!${field(0)}`) || undefined);
    await open();
    assert.equal(await evaluate(`${field(0)}.value`), '');
    if (kind === 'datetime') await click(host + ' .bf-date-picker__days button[tabindex="0"]');
    await choose(0, '9'); await choose(1, '30');
    await click(host + ' .bf-calendar-apply');
    await state('apply commits through Forms', initial, 'VALID', 'false');
    await action('reject');
    await open(); await choose(1, '31'); await click(host + ' .bf-calendar-apply');
    await state('host can synchronously reject an edit', initial);
    await open();
    assert.equal(await evaluate(`${field(1)}.value`), '30');
    await choose(1, '31'); await click(host + ' .bf-calendar-apply');
    await state('subsequent edit is accepted', initial.slice(0, -2) + '31', 'VALID', 'false');
  }
  console.log('Angular calendar Reactive Forms smoke passed (Time and DateTime).');
}
