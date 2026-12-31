import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {basename, join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {build} from 'esbuild';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {browser, waitFor, withChromiumBrowser} from './helpers/reference-browser';
import {assertFormDangerScopes} from './helpers/form-danger';

const fixture = `
import {Component, Directive, signal} from '@angular/core';
import {createApplication} from '@angular/platform-browser';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ExactAmountDirective, GroupedNumberInputDirective, PriceInputDirective, UiButtonComponent, UiDataStateComponent, UiFormFieldComponent, UiInputComponent, UiSelectDirective} from '../../../angular';
import {DateTimePickerExampleComponent} from '../../../examples/docs-editing/date-time-picker.component';

// Stand-in for a host field library that also binds aria-invalid; no third-party library in the fixture.
@Directive({selector: '[matInput], [matNativeControl]', host: {'[attr.aria-invalid]': '"false"'}})
class HostField {}

@Component({
  selector: 'app-test', imports: [ExactAmountDirective, GroupedNumberInputDirective, PriceInputDirective, UiButtonComponent, UiDataStateComponent, UiFormFieldComponent, UiInputComponent, UiSelectDirective, DateTimePickerExampleComponent, ReactiveFormsModule, HostField],
  template: \`
    <section id="danger-scope">
      <app-form-field label="Quantity" controlId="quantity" error="Required">
        <input id="quantity" type="number" app-input controlSize="sm" [invalid]="invalid()" [formControl]="quantity" />
      </app-form-field>
      <input id="text" app-input />
      <textarea id="notes" app-input aria-invalid="true"></textarea>
      <select id="choice" app-select controlSize="lg" [invalid]="invalid()" [formControl]="choice">
        <option [ngValue]="option">One</option>
      </select>
      <button app-button variant="danger">Delete</button>
    </section>
    <input id="projected-input" app-input matInput [invalid]="invalid()" />
    <select id="projected-select" app-select matNativeControl [invalid]="invalid()"></select>
    <input id="grouped" appGroupedNumber />
    <input id="price" appPriceInput />
    <input id="exact" [appExactAmount]="amountPolicy" />
    <input id="numeric-material" appPriceInput matInput />
    <section id="loading"><button app-button loading>Save</button><app-data-state state="loading" /></section>
    <section id="button-states">
      <a app-button disabled href="#disabled">Primary</a>
      <a app-button disabled variant="secondary" href="#disabled">Secondary</a>
      <a app-button loading variant="ghost" href="#disabled">Ghost</a>
      <a app-button disabled variant="danger" href="#disabled">Danger</a>
      <a app-button href="#enabled">Enabled</a>
    </section>
    <app-date-time-picker-example />
  \`,
})
class Fixture {
  readonly invalid = signal(true);
  readonly amountPolicy = {unit: 'USD', scale: 2};
  quantity = new FormControl<number | null>(3);
  option = {id: 1};
  choice = new FormControl<{id: number} | null>(null);
}

(async () => {
  const app = await createApplication();
  const {instance} = app.bootstrap(Fixture);
  const q = <T extends HTMLElement = HTMLElement>(id: string) => document.querySelector<T>(id)!;
  const expect = (actual: unknown, expected: unknown, label: string) => {
    if (actual !== expected) throw new Error(label + ': ' + actual + ' !== ' + expected);
  };
  const checkInvalid = (expected: string | null) => {
    for (const id of ['#quantity', '#choice']) expect(q(id).getAttribute('aria-invalid'), expected, id);
    for (const id of ['#projected-input', '#projected-select']) expect(q(id).getAttribute('aria-invalid'), 'false', id);
    expect(q('#notes').getAttribute('aria-invalid'), 'true', 'consumer attribute stays intact');
  };
  checkInvalid('true');
  expect(q('#quantity').dataset['size'], 'sm', 'input size');
  expect(q('#choice').dataset['size'], 'lg', 'select size');
  instance.invalid.set(false); app.tick(); checkInvalid(null);
  const edge = (id: string) => getComputedStyle(q(id)).borderInlineStartColor;
  const scope = document.documentElement;
  scope.style.setProperty('--ui-control-border', 'teal');
  scope.style.setProperty('--ui-border-strong', 'purple');
  for (const id of ['#text', '#quantity', '#choice', '#grouped', '#price', '#exact']) expect(edge(id), 'rgb(0, 128, 128)', id + ' control edge');
  expect(getComputedStyle(q('#numeric-material')).borderInlineStartColor === 'rgb(0, 128, 128)', false, 'Material owns numeric border');
  q('#notes').removeAttribute('aria-invalid');
  expect(edge('#notes'), 'rgb(0, 128, 128)', 'textarea control edge');
  q('#notes').setAttribute('aria-invalid', 'true');
  scope.style.setProperty('--ui-control-border', 'initial');
  for (const id of ['#text', '#choice']) expect(edge(id), 'rgb(128, 0, 128)', id + ' legacy fallback');
  for (const id of ['#projected-input', '#projected-select']) expect(getComputedStyle(q(id)).borderTopWidth, '0px', id + ' no double border');
  instance.invalid.set(true); app.tick(); checkInvalid('true');
  for (const id of ['#quantity', '#notes', '#choice']) {
    q(id).focus();
    const style = getComputedStyle(q(id));
    expect(style.borderInlineStartColor, 'rgb(153, 27, 27)', id + ' error');
    expect(style.outlineColor, 'rgb(37, 99, 235)', id + ' focus');
    expect(style.outlineStyle, 'solid', id + ' visible focus ring');
  }
  const input = q<HTMLInputElement>('#quantity');
  input.value = '24'; input.dispatchEvent(new Event('input'));
  expect(instance.quantity.value, 24, 'number value accessor');
  instance.quantity.reset(); expect(input.value, '', 'reset');
  const select = q<HTMLSelectElement>('#choice');
  select.selectedIndex = 0; select.dispatchEvent(new Event('change'));
  expect(instance.choice.value, instance.option, 'object select accessor');
  const switcher = q<HTMLSelectElement>('app-date-time-picker-example select[app-select]');
  const model = () => q('app-date-time-picker-example p[role="status"] bdi').textContent;
  const year = () => q('baft-date-time-picker .bf-date-picker__trigger').textContent?.match(/[۰-۹]{4}/)?.[0];
  expect(year(), '۱۴۰۴', 'default Jalali');
  for (const [calendar, expected] of [['gregorian', '۲۰۲۵'], ['islamic-civil', '۱۴۴۶'], ['jalali', '۱۴۰۴']]) {
    switcher.value = calendar; switcher.dispatchEvent(new Event('change')); app.tick();
    expect(year(), expected, calendar); expect(model(), '2025-03-21T09:30', 'same Gregorian model');
  }
  q('output').textContent = 'passed';
})().catch(e => { document.querySelector('output')!.textContent = e.stack; });`;

test('Angular native controls preserve forms, validation ownership and the date-time demo',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-native-controls-'));
    const scratch = await mkdtemp(resolve('tests/fixtures/native-controls-'));
    try {
      const path = join(scratch, 'fixture.ts');
      await writeFile(path, "import '@angular/compiler';\n" + fixture);
      const {options} = readConfiguration(resolve('angular/tsconfig.json'));
      const {diagnostics} = performCompilation({rootNames: [path], options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics(diagnostics), '');
      await build({entryPoints: [join(dir, 'tests', 'fixtures', basename(scratch), 'fixture.js')],
        bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'test.js')});
      const html = join(dir, 'test.html');
      const styles = ['tokens', 'angular-controls'].map(name => `<link rel=stylesheet href="${pathToFileURL(resolve('styles', name + '.css')).href}">`).join('');
      await writeFile(html, `<!doctype html><meta charset=utf-8>${styles}<app-test></app-test><output></output><script src=test.js></script>`);
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'reduce'}]});
        await send('Emulation.setFocusEmulationEnabled', {enabled: true});
        await send('Page.navigate', {url: pathToFileURL(html).href});
        const result = await waitFor('native controls test result', async () => await evaluate("document.querySelector('output')?.textContent") || undefined);
        assert.equal(result, 'passed');
        await assertFormDangerScopes(evaluate);
        const durations = () => evaluate(`['button', '.spinner', '.spin'].map((selector, index) => {
          const style = getComputedStyle(document.querySelector('#loading ' + selector));
          return index ? style.animationDuration : style.transitionDuration;
        })`);
        assert.deepEqual(await durations(), ['0s', '0s', '0s']);
        const buttonStyle = (selector: string) => evaluate(`(() => {
          const s = getComputedStyle(document.querySelector(${JSON.stringify(selector)}));
          return [s.backgroundColor, s.color, s.borderTopColor, s.cursor];
        })()`);
        const hover = async (selector: string) => {
          const point = await evaluate(`(() => {
            const el = document.querySelector(${JSON.stringify(selector)});
            el.scrollIntoView({block: 'center'});
            const r = el.getBoundingClientRect();
            return {x: r.left + r.width / 2, y: r.top + r.height / 2};
          })()`);
          await send('Input.dispatchMouseEvent', {type: 'mouseMoved', ...point});
        };
        for (const variant of ['primary', 'secondary', 'ghost', 'danger']) {
          const selector = `#button-states a[data-variant="${variant}"]${variant === 'primary' ? '[aria-disabled]' : ''}`;
          const before = await buttonStyle(selector);
          await hover(selector);
          assert.deepEqual(await buttonStyle(selector), before, `${variant}: disabled link stays muted on hover`);
        }
        await hover('#button-states a[aria-disabled]');
        const enabled = '#button-states a:not([aria-disabled])';
        const before = await buttonStyle(enabled);
        await hover(enabled);
        assert.notDeepEqual(await buttonStyle(enabled), before, 'enabled link responds to hover');
        await send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'no-preference'}]});
        assert.deepEqual(await durations(), ['0.15s, 0.15s', '0.75s', '1s']);
        await evaluate("document.querySelector('#loading').style.cssText = '--ui-motion-duration-control: 2s; --ui-motion-duration-spinner: 3s; --ui-motion-duration-busy: 4s'");
        assert.deepEqual(await durations(), ['2s, 2s', '3s', '4s']);
        await send('Emulation.setTouchEmulationEnabled', {enabled: true, maxTouchPoints: 5});
        const touch = await evaluate(`['#quantity', '#text', '#choice', '#grouped', '#price', '#exact', '#loading button', '#projected-input', '#projected-select'].map(selector => {
          const el = document.querySelector(selector), style = getComputedStyle(el);
          return [selector, parseFloat(style.minBlockSize), parseFloat(style.fontSize)];
        })`);
        for (const [selector, minHeight, fontSize] of touch.slice(0, 7)) {
          assert.ok(minHeight >= 44, `${selector}: touch target ${minHeight}`);
          if (selector !== '#loading button') assert.ok(fontSize >= 16, `${selector}: touch font ${fontSize}`);
        }
        for (const [selector, minHeight] of touch.slice(7)) assert.equal(minHeight, 0, `${selector}: Material owns sizing`);
      });
    } finally {
      for (const path of [scratch, dir]) await rm(path, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
    }
  });
