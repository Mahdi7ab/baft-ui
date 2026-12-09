import assert from 'node:assert/strict';
import {pressReferenceKey, waitFor, type withChromiumBrowser} from '../../helpers/reference-browser';

type Session = Parameters<Parameters<typeof withChromiumBrowser>[0]>[0];

export async function exerciseAngularCalendarForms({send, evaluate}: Session) {
  for (const [kind, initial, selections] of [
    ['time', '09:30', ['9', '30']],
    ['datetime', '2025-03-20T09:30', ['2025', '3', '20', '9', '30']],
  ] as const) {
    const host = `[data-host-calendar="${kind}"]`;
    const action = (name: string) => `${host} button[data-action="${name}"]`;
    const click = (name: string) => evaluate(`document.querySelector(${JSON.stringify(action(name))}).click()`);
    const field = (index: number) => `document.querySelectorAll('${host} select')[${index}]`;
    const read = () => evaluate(`(() => {
      const output = document.querySelector('${host} output');
      const fields = [...document.querySelectorAll('${host} select')];
      return {value: output.textContent.trim(), ...output.dataset,
        selections: fields.map(field => field.value), disabled: fields.map(field => field.matches(':disabled'))};
    })()`);
    const choose = (index: number, value: string) => evaluate(`(() => {
      const field = ${field(index)};
      if (field.matches(':disabled') || ![...field.options].some(option => option.value === '${value}')) {
        throw new Error('Unavailable calendar option: ${kind} #${index} ${value}');
      }
      field.value = '${value}';
      field.dispatchEvent(new Event('change', {bubbles: true}));
    })()`);
    const expectState = async (message: string, expected: object) => {
      let actual: Awaited<ReturnType<typeof read>>;
      try {
        await waitFor(`${kind}: ${message}`, async () => {
          actual = await read();
          return Object.entries(expected).every(([key, value]) => JSON.stringify(actual[key]) === JSON.stringify(value)) || undefined;
        });
      } catch (error) {
        throw new Error(`${kind}: ${message}; expected ${JSON.stringify(expected)}, observed ${JSON.stringify(actual)}`, {cause: error});
      }
    };

    await expectState('initial model', {value: initial, status: 'VALID', touched: 'false', pristine: 'true', selections});
    assert.equal(await evaluate(`getComputedStyle(document.querySelector('${host} .bf-calendar-parts')).display`), 'flex');
    await evaluate(`${field(0)}.focus()`);
    await pressReferenceKey(send, 'Tab');
    assert.equal(await evaluate(`document.activeElement === ${field(1)}`), true);
    assert.equal((await read()).touched, 'false', 'Moving within the picker must not mark the control touched');
    for (let index = 1; index < selections.length; index++) await pressReferenceKey(send, 'Tab');
    assert.equal(await evaluate(`document.activeElement.matches(${JSON.stringify(action('reset'))})`), true);
    await expectState('Tab out marks the control touched', {touched: 'true', pristine: 'true', value: initial});

    await click('disable');
    await expectState('disable prevents every native selection', {status: 'DISABLED', value: initial, disabled: selections.map(() => true)});
    await click('disable');
    await expectState('enable restores selections', {status: 'VALID', value: initial, selections, disabled: selections.map(() => false)});

    await click('min');
    await expectState('new minimum makes the existing model invalid without an edit', {status: 'INVALID', value: initial, pristine: 'true'});
    assert.equal(await evaluate(`(() => {
      const field = ${field(0)};
      return field.getAttribute('aria-invalid') === 'true' &&
        document.getElementById(field.getAttribute('aria-describedby'))?.textContent.includes('Choose a value at or after');
    })()`), true);
    await click('min');
    await expectState('original minimum clears the validation error and restores the selection', {status: 'VALID', value: initial, selections});
    assert.equal(await evaluate(`${field(0)}.hasAttribute('aria-describedby')`), false);

    await click('reset');
    const empty = {value: 'No value', selections: selections.map(() => ''), status: 'VALID', touched: 'false', pristine: 'true'};
    await expectState('reset clears the model and interaction state', empty);
    await choose(0, selections[0]);
    await expectState('an incomplete draft stays local', {value: 'No value', selections: [selections[0], ...empty.selections.slice(1)]});
    await click('reset');
    await expectState('reset also discards a draft with no committed value', empty);
    for (const [index, value] of selections.entries()) await choose(index, value);
    await expectState('complete input commits through Angular Forms', {value: initial, status: 'VALID', pristine: 'false', selections});

    const minute = selections.length - 1;
    await click('reject');
    const rejectButton = `document.querySelector(${JSON.stringify(action('reject'))})`;
    assert.equal(await evaluate(`${rejectButton}.getAttribute('aria-pressed')`), 'true');
    await choose(minute, '31');
    await waitFor(`${kind}: host observes the edit and resets immediately`, async () =>
      await evaluate(`${rejectButton}.getAttribute('aria-pressed')`) === 'false' || undefined);
    await expectState('synchronous host reset restores the native selection as well as the model',
      {value: initial, status: 'VALID', pristine: 'true', touched: 'false', selections});
    await choose(minute, '31');
    await expectState('the next accepted edit still commits', {value: initial.slice(0, -2) + '31',
      status: 'VALID', pristine: 'false', selections: [...selections.slice(0, minute), '31']});
  }
  console.log('Angular calendar Reactive Forms smoke passed (Time and DateTime).');
}
