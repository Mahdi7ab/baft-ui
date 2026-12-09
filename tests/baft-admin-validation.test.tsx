import '@angular/compiler';
import assert from 'node:assert/strict';
import test from 'node:test';
import {FormControl, FormGroup} from '@angular/forms';
import {normalizeDigits, validateIran, type IranValidationKind} from '../examples/baft-admin/validation/iran';
import {iranValidator} from '../examples/baft-admin/validation/iran.validator';
import {browser, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

const synthetic = {
  national: '۰۰۰۰۰۰۰۰۰۱', mobile: '۰۹۰۰۰۰۰۰۰۰۱', postal: '۰۰۰۰۰۰۰۰۰۰',
  card: '۰۰۰۰-۰۰۰۰-۰۰۰۰-۰۰۱۸', iban: 'ir85 ۰۱۲۳ ۴۵۶۷ ۸۹۰۱ ۲۳۴۵ ۶۷۸۹ ۰۱', account: '٠٠٠١٢٣',
};

test('normalization preserves leading zeroes, punctuation, and non-digit text', () => {
  assert.equal(normalizeDigits(' ۰۱۲۳۴۵۶۷۸۹ / ٠١٢٣٤٥٦٧٨٩ / +012 x '), ' 0123456789 / 0123456789 / +012 x ');
});

test('Iran validation keeps structural checks separate from card and IBAN checksum checks', () => {
  const cases: ReadonlyArray<[IranValidationKind, string[], string[]]> = [
    ['national', [synthetic.national, '0123456789'], ['0000000000', '1111111111', '123456789', '12345-67890']],
    ['mobile', [synthetic.mobile, '+۹۸ ۹۰۰-۰۰۰۰۰۰۱', '00989000000001'], ['9000000001', '09123', '+1 9000000001', '02100000000', '09a00000001']],
    ['landline', ['01000000000', '۰۲۱-۲۳۴۵۶۷۸۹', '+98 01 00000000', '+989000000001'], ['021123456', '+1 2123456789', '021--23456789', '02123456789x5']],
    ['postal', [synthetic.postal, '1234567890'], ['123456789', '12345-67890', '12345 67890']],
    ['card', [synthetic.card, '9999 9912 3456 7893'], ['0000000000000019', '0000000000000000', '9999x9912 3456 7893', '000000000000018']],
    ['iban', [synthetic.iban, 'IR49' + '0'.repeat(22)], ['IR840123456789012345678901', 'IR850123456789012345678902', 'GB850123456789012345678901', 'IR85A123456789012345678901']],
    ['account', [synthetic.account, '1'.repeat(20)], ['00001', '1'.repeat(21), '000-123']],
  ];
  for (const [kind, valid, invalid] of cases) {
    for (const input of valid) assert.equal(validateIran(kind, input), true, `${kind}: ${input}`);
    for (const input of [...invalid, ' \t ']) assert.equal(validateIran(kind, input), false, `${kind}: ${input}`);
  }
  assert.equal(validateIran('account', '۰۰۰۹', {minLength: 4, maxLength: 4}), true);
  for (const policy of [{minLength: 5, maxLength: 4}, {minLength: 0, maxLength: 5}, {minLength: 1.5, maxLength: 5},
    {minLength: 1, maxLength: Infinity}]) assert.equal(validateIran('account', '0009', policy), false);
});

test('Angular adapter handles optional, required, configured and disabled controls', () => {
  const optional = new FormControl('  ', iranValidator('landline'));
  assert.equal(optional.valid, true);
  optional.setValue('021');
  assert.deepEqual(optional.errors, {iranFormat: {kind: 'landline'}});
  optional.setValue('۰۲۱-۲۳۴۵۶۷۸۹');
  assert.equal(optional.valid, true);
  optional.reset();
  assert.equal(optional.valid, true);

  const account = new FormControl<string | number>(' ', iranValidator('account', {required: true, accountPolicy: {minLength: 4, maxLength: 4}}));
  assert.deepEqual(account.errors, {required: true});
  account.setValue('۰۰۰۹');
  assert.equal(account.valid, true);
  account.setValue(1009);
  assert.deepEqual(account.errors, {iranFormat: {kind: 'account'}});
  const group = new FormGroup({optional, account});
  account.disable();
  assert.deepEqual(group.value, {optional: null});
  assert.deepEqual(group.getRawValue(), {optional: null, account: 1009});
  assert.equal(group.valid, true);
  account.enable();
  assert.equal(group.invalid, true);
});

test('the desk handles localized values, focuses errors, and only checks without saving',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, async () => {
    await withReferenceBrowser(async ({send, evaluate, base}) => {
      const desk = 'admin-validation';
      const inDesk = (js: string) => evaluate(`(() => { const desk = document.querySelector('${desk}'); ${js} })()`);
      const ready = () => waitFor('validation desk', async () => await inDesk('return !!desk?.querySelector("form");') || undefined, 18_000);
      const active = () => inDesk('return document.activeElement.id.split("-").at(-1);');
      const fill = (name: string, value: string) => inDesk(`
        const field = desk.querySelector('input[id$="-${name}"]');
        field.value = ${JSON.stringify(value)};
        field.dispatchEvent(new Event('input', {bubbles:true}));`);
      const status = () => inDesk('return desk.querySelector("[role=status]").textContent.trim();');
      const click = (selector: string) => inDesk(`desk.querySelector(${JSON.stringify(selector)}).click();`);
      const check = () => click('button[type=submit]');
      await send('Emulation.setDeviceMetricsOverride', {width: 350, height: 800, deviceScaleFactor: 1, mobile: false});
      await send('Page.navigate', {url: `${base}?lang=en#/baft-admin/validation`});
      await ready();
      assert.deepEqual(await inDesk(`
        const section = desk.querySelector('section');
        const readonly = desk.querySelector('[readonly]');
        return [section.lang, section.dir, section.scrollWidth <= section.clientWidth,
          readonly.value, readonly.disabled, desk.querySelector('input[id$="-disabled"]').disabled,
          desk.querySelector('input[id$="-landline"]').required];`), ['en', 'ltr', true, '000123456', false, true, false]);
      await check();
      await waitFor('focus on first required field', async () => await active() === 'national' || undefined);
      assert.deepEqual(await inDesk(`
        const field = document.activeElement;
        return [field.labels[0].textContent.trim(), field.getAttribute('aria-invalid'),
          document.getElementById(field.getAttribute('aria-describedby').split(' ')[0]).textContent];`),
      ['National ID *', 'true', 'This field is required.']);

      for (const [name, value] of Object.entries(synthetic)) await fill(name, value);
      await fill('amount', '۱٫۵');
      await check();
      await waitFor('focus on invalid fractional rial', async () => await active() === 'amount' || undefined);
      await fill('amount', '۹۰۰۷۱۹۹۲۵۴۷۴۰۹۹۳');
      await check();
      await waitFor('focus on required date', async () => await inDesk(`return document.activeElement.textContent.trim() === 'Choose date';`) || undefined);
      await pressReferenceKey(send, 'Enter');
      await waitFor('open Persian calendar', async () => await inDesk('return desk.querySelector("baft-date-picker dialog")?.open;'));
      await pressReferenceKey(send, 'Enter');
      await check();
      await waitFor('success without a landline', async () => await status() === 'All fields passed the local checks. Nothing was sent or saved.' || undefined);
      await fill('account', 'bad');
      await waitFor('cleared success after edit', async () => await status() === '' || undefined);
      await inDesk(`Array.from(desk.querySelectorAll('button')).find(b => b.textContent.trim() === 'Clear form').click();`);
      await waitFor('focus after clear', async () => await active() === 'national' || undefined);
      assert.deepEqual(await inDesk(`return [desk.querySelector('input[id$="-national"]').value,
        desk.querySelector('[readonly]').value, Array.from(desk.querySelectorAll('[aria-invalid=true]')).map(el => el.id)];`), ['', '000123456', []]);

      await send('Page.navigate', {url: `${base}?lang=fa#/baft-admin/validation`});
      await waitFor('Persian desk', async () => await inDesk('return desk?.querySelector("section")?.lang === "fa";') || undefined);
      assert.deepEqual(await inDesk(`return [desk.querySelector('section').dir,
        desk.querySelector('input[id$="-national"]').labels[0].textContent.trim(),
        desk.querySelector('baft-date-picker fieldset').lang];`), ['rtl', 'کد ملی *', 'fa']);
    }, {workspaceLanguage: 'en'});
  });
