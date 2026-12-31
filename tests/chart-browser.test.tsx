import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

const types = ['column', 'bar', 'line', 'area', 'pie', 'donut'];

test('all chart adapters support pointer, touch, keyboard, reduced motion and forced colors',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-angular-chart-'));
    try {
      const {options} = readConfiguration(resolve('angular/tsconfig.json'));
      const {diagnostics} = performCompilation({rootNames: [resolve('angular/chart/index.ts')],
        options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics(diagnostics), '');
      const reactSymbols = JSON.stringify(resolve('react/chart/index.tsx'));
      const vueSymbols = JSON.stringify(resolve('vue/display/chart.ts'));
      const symbols = JSON.stringify(join(dir, 'angular/chart/index.js'));
      await build({stdin: {resolveDir: process.cwd(), loader: 'ts', contents: `
        import '@angular/compiler';
        import {createElement} from 'react';
        import {flushSync} from 'react-dom';
        import {createRoot} from 'react-dom/client';
        import {createApp, h, reactive} from 'vue';
        import {BaftChart as ReactChart} from ${reactSymbols};
        import {BaftChart as VueChart} from ${vueSymbols};
        import {createComponent} from '@angular/core';
        import {createApplication} from '@angular/platform-browser';
        import {BaftChartComponent} from ${symbols};
        (async () => {
          const app = await createApplication();
          const host = document.querySelector('#angular')!;
          const data = {label: 'Order totals', locale: 'en', categories: ['January', 'February', 'March'],
            series: [{label: 'Orders', values: [24, 32, -3]}, {label: 'Returns', values: [6, 3, 0]}]};
          const pointLog = {angular: [], react: [], vue: []};
          const reactRoot = createRoot(document.querySelector('#react')!);
          const chartOptions = {type: 'column', interactive: false, showTooltip: false, animated: false};
          const vueOptions = reactive({...chartOptions});
          createApp({render: () => h(VueChart, {...data, ...vueOptions, onPointClick: point => pointLog.vue.push(point)})})
            .mount('#vue');
          const chart = createComponent(BaftChartComponent, {environmentInjector: app.injector, hostElement: host});
          for (const [name, value] of Object.entries(data)) chart.setInput(name, value);
          chart.instance.pointClick.subscribe(point => pointLog.angular.push(point));
          app.attachView(chart.hostView);
          Object.assign(window, {pointLog,
            updateChart(type: string, options = {}) {
              Object.assign(chartOptions, {type}, options);
              chart.setInput('type', type);
              for (const [name, value] of Object.entries(options)) chart.setInput(name, value);
              app.tick();
              flushSync(() => reactRoot.render(createElement(ReactChart, {...data, ...chartOptions,
                onPointClick: point => pointLog.react.push(point)})));
              Object.assign(vueOptions, {type}, options);
            }});
          app.tick();
        })().catch(error => { document.querySelector('output')!.textContent = String(error.stack ?? error); });
      `}, bundle: true, jsx: 'automatic', nodePaths: [resolve('node_modules')], outfile: join(dir, 'chart.js')});
      for (const name of ['chart', 'tokens']) await copyFile(resolve(`styles/${name}.css`), join(dir, `${name}.css`));
      const html = join(dir, 'index.html');
      await writeFile(html, `<!doctype html><html lang="en"><meta charset="utf-8"><link rel="stylesheet" href="tokens.css">
        <link rel="stylesheet" href="chart.css"><style>main { inline-size: 280px }
        .bf-chart-table-wrap table { min-inline-size: 48rem }</style>
        <main data-theme="dark" dir="rtl"><div id="angular"></div><div id="react" hidden></div><div id="vue" hidden></div></main><output></output><script src="chart.js"></script>`);
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Page.navigate', {url: pathToFileURL(html).href});
        await waitFor('compiled Angular chart', async () => await evaluate("document.querySelector('output').textContent || Boolean(window.updateChart)") || undefined)
          .then(result => assert.equal(result, true, String(result)));
        for (const direction of ['rtl', 'ltr']) {
          await evaluate(`document.querySelector('main').dir = '${direction}'`);
          for (const type of types) {
            const radial = type === 'pie' || type === 'donut';
            const state = await evaluate(`(() => {
              window.updateChart('${type}');
              const figure = document.querySelector('figure');
              const svg = figure.querySelector('svg');
              const mark = svg.querySelector('path');
              return {type: figure.dataset.type, namespace: mark.namespaceURI, path: mark.getAttribute('d'),
                viewBox: svg.getAttribute('viewBox'), mirrored: getComputedStyle(svg).transform !== 'none',
                fits: figure.scrollWidth === figure.clientWidth, columnCount: figure.querySelectorAll('thead th').length};
            })()`);
            assert.equal(state.type, type);
            assert.equal(state.namespace, 'http://www.w3.org/2000/svg');
            assert.match(state.path, /^M/);
            assert.equal(state.viewBox, radial ? '0 0 240 240' : '0 0 640 240');
            assert.equal(state.mirrored, !radial && direction === 'rtl');
            assert.equal(state.fits, true, `${direction}: ${type} overflows its container`);
            assert.equal(state.columnCount, radial ? 2 : 3);
          }
        }
        await evaluate("document.querySelector('summary').focus()");
        await pressReferenceKey(send, 'Enter');
        assert.equal(await evaluate("document.querySelector('details').open"), true);
        assert.deepEqual(await evaluate("Array.from(document.querySelectorAll('#angular tbody td'), cell => cell.textContent)"), ['24', '32', '-3']);
        await send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'no-preference'}]});
        for (const adapter of ['angular', 'react', 'vue']) {
          const host = `#${adapter}`;
          const point = `${host} [data-chart-point="0:0"]`;
          const other = `${host} [data-chart-point="0:1"]`;
          const tip = `${host} .bf-chart-tooltip`;
          const pressed = () => evaluate(`document.querySelector('${point}').getAttribute('aria-pressed')`);
          const expectPressed = (value: string) => waitFor(`${adapter} aria-pressed=${value}`,
            async () => await pressed() === value || undefined);
          const tipText = () => evaluate(`document.querySelector('${tip}')?.textContent`);
          const expectTip = (pattern: RegExp) => waitFor(`${adapter} tooltip ${pattern}`,
            async () => pattern.test((await tipText()) ?? '') || undefined);
          const expectNoTip = () => waitFor(`${adapter} hidden tooltip`, async () => await tipText() === undefined || undefined);
          const move = async (x: number, y: number) => { await send('Input.dispatchMouseEvent', {type: 'mouseMoved', x, y}); };
          const position = (selector: string) => evaluate(`(() => {
            const point = document.querySelector('${selector}');
            point.scrollIntoView({block: 'nearest', inline: 'nearest'});
            const {x, y, width, height} = point.getBoundingClientRect();
            return {x: x + width / 2, y: y + height / 2};
          })()`);
          const mouseClick = async (x: number, y: number) => {
            await send('Input.dispatchMouseEvent', {type: 'mousePressed', button: 'left', clickCount: 1, x, y});
            await send('Input.dispatchMouseEvent', {type: 'mouseReleased', button: 'left', clickCount: 1, x, y});
          };
          await evaluate(`document.querySelector('main').dir = 'rtl';
            for (const el of document.querySelector('main').children) el.hidden = el.id !== '${adapter}';
            window.updateChart('column', {interactive: true, showTooltip: true, animated: true});`);
          await waitFor(`${adapter} point`, async () => await evaluate(`document.querySelector('${point}')?.getAttribute('role')`) || undefined);
          const plotScroll = `${host} .bf-chart-scroll`;
          const plotState = () => evaluate(`(() => {
            const el = document.querySelector('${plotScroll}');
            return {overflow: el.scrollWidth > el.clientWidth, tab: el.getAttribute('tabindex'),
              label: el.getAttribute('aria-label'), hint: !!el.parentElement.querySelector(':scope > .bf-chart-scroll-hint'),
              markWidth: el.querySelector('[data-mark="shape"]').getBoundingClientRect().width, left: el.scrollLeft};
          })()`);
          await waitFor(`${adapter} narrow plot`, async () => (await plotState()).hint || undefined);
          let plot = await plotState();
          assert.ok(plot.overflow && plot.markWidth >= 24, adapter);
          assert.equal(plot.tab, '0', adapter); assert.equal(plot.label, 'Chart plot', adapter);
          await evaluate(`document.querySelector('${plotScroll}').focus()`);
          await pressReferenceKey(send, 'ArrowLeft');
          await waitFor(`${adapter} keyboard plot scrolling`, async () => (await plotState()).left !== 0 || undefined);
          await evaluate("document.querySelector('main').style.inlineSize = '600px'");
          await waitFor(`${adapter} expanded plot`, async () => !(await plotState()).hint || undefined);
          plot = await plotState(); assert.equal(plot.overflow, false, adapter); assert.equal(plot.tab, null, adapter);
          await evaluate("document.activeElement.blur(); document.querySelector('main').style.inlineSize = ''");
          await waitFor(`${adapter} narrow plot restored`, async () => (await plotState()).hint || undefined);
          const table = `${host} .bf-chart-table-wrap`;
          const tableState = () => evaluate(`(() => {
            const el = document.querySelector('${table}');
            return {overflow: el.scrollWidth > el.clientWidth, tab: el.getAttribute('tabindex'),
              role: el.getAttribute('role'), label: el.getAttribute('aria-label'),
              hint: !!el.parentElement.querySelector('.bf-chart-scroll-hint'), left: el.scrollLeft};
          })()`);
          await evaluate(`document.querySelector('${host} details').open = true`);
          await waitFor(`${adapter} narrow data table`, async () => (await tableState()).hint || undefined);
          let tableView = await tableState();
          assert.ok(tableView.overflow, adapter);
          assert.equal(tableView.tab, '0', adapter); assert.equal(tableView.role, 'region', adapter);
          assert.equal(tableView.label, 'Order totals · View data', adapter);
          await evaluate(`document.querySelector('${table}').focus()`);
          await pressReferenceKey(send, 'ArrowLeft');
          await waitFor(`${adapter} keyboard table scrolling`, async () => (await tableState()).left !== 0 || undefined);
          assert.equal(await evaluate(`getComputedStyle(document.querySelector('${table}')).outlineStyle`), 'solid');
          await evaluate("document.querySelector('main').style.inlineSize = '1000px'");
          await waitFor(`${adapter} expanded data table`, async () => !(await tableState()).hint || undefined);
          tableView = await tableState();
          assert.equal(tableView.overflow, false, adapter); assert.equal(tableView.tab, null, adapter);
          assert.equal(tableView.role, null, adapter); assert.equal(tableView.label, null, adapter);
          await evaluate(`document.activeElement.blur(); document.querySelector('${host} details').open = false;
            document.querySelector('main').style.inlineSize = ''`);
          assert.equal(await evaluate(`getComputedStyle(document.querySelector('${host} svg')).animationName`), 'bf-chart-reveal');
          let a = await position(point);
          await move(a.x, a.y);
          await expectTip(/January.*Orders.*24/);
          assert.equal(await evaluate(`(() => {
            const plot = document.querySelector('${host} .bf-chart-plot').getBoundingClientRect();
            const viewport = document.querySelector('${plotScroll}').getBoundingClientRect();
            const tip = document.querySelector('${tip}').getBoundingClientRect();
            return tip.left >= plot.left - 1 && tip.right <= plot.right + 1 &&
              tip.top >= viewport.top - 1 && tip.bottom <= viewport.bottom + 1;
          })()`), true, `${adapter} RTL tooltip stays in the narrow plot`);
          await move(350, 1);
          await expectNoTip();
          a = await position(point);
          await move(a.x, a.y);
          await mouseClick(a.x, a.y);
          await expectPressed('true');
          assert.deepEqual(await evaluate(`window.pointLog.${adapter}.at(-1)`),
            {categoryIndex: 0, seriesIndex: 0, category: 'January', series: 'Orders', value: 24, formattedValue: '24'});
          const b = await position(other);
          await move(b.x, b.y);
          await expectTip(/February/);
          await move(350, 1);
          await evaluate(`document.activeElement.blur()`);
          await expectTip(/January/);
          await evaluate(`document.querySelector('${point}').focus()`);
          const focused = () => evaluate('document.activeElement?.getAttribute("data-chart-point")');
          const expectFocus = (key: string) => waitFor(`${adapter} focus ${key}`, async () => await focused() === key || undefined);
          const tabStops = () => evaluate(`Array.from(document.querySelectorAll('${host} [data-chart-point][tabindex="0"]'), el => el.getAttribute('data-chart-point'))`);
          await expectFocus('0:0');
          await pressReferenceKey(send, 'ArrowLeft'); // RTL category axis advances to February.
          await expectFocus('0:1');
          await pressReferenceKey(send, 'ArrowDown'); // Next series in the same category.
          await expectFocus('1:1');
          await waitFor(`${adapter} roving tab stop`, async () => JSON.stringify(await tabStops()) === '["1:1"]' || undefined);
          await pressReferenceKey(send, 'End');
          await expectFocus('1:2');
          await pressReferenceKey(send, 'Home');
          await expectFocus('0:0');
          await pressReferenceKey(send, 'Escape');
          await expectPressed('false');
          await expectNoTip();
          await pressReferenceKey(send, ' ');
          await expectPressed('true');
          await pressReferenceKey(send, 'Enter');
          await expectPressed('false');
          a = await position(point);
          await send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [a]});
          await send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
          await waitFor(`${adapter} touch selection`, async () => await pressed() === 'true' || undefined);
          await evaluate("window.updateChart('donut')");
          await expectPressed('false');
          await evaluate(`document.querySelector('${point}').focus()`);
          await pressReferenceKey(send, 'ArrowRight');
          await expectFocus('0:1');
          await pressReferenceKey(send, 'Home');
          await expectFocus('0:0');
          await expectTip(/January.*Orders.*24.*42\.9%/);
          await send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'reduce'}]});
          assert.equal(await evaluate(`getComputedStyle(document.querySelector('${host} svg')).animationName`), 'none');
          await send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'no-preference'}]});
          await evaluate("window.updateChart('line', {interactive: false, showTooltip: true, animated: false})");
          assert.equal(await pressed(), null);
          await move(350, 1);
          const dot = await position(point);
          await move(dot.x, dot.y);
          await expectTip(/January/);
          await mouseClick(dot.x, dot.y);
          assert.equal(await pressed(), null);
          assert.equal(await evaluate(`window.pointLog.${adapter}.length`), 4);
          await evaluate("window.updateChart('line', {showTooltip: false})");
          await expectNoTip();
          assert.equal(await evaluate(`document.querySelector('${host} [data-chart-point]')`), null);

          await move(350, 1);
          await send('Emulation.setEmulatedMedia', {features: [{name: 'forced-colors', value: 'active'}]});
          assert.equal(await evaluate("matchMedia('(forced-colors: active)').matches"), true);
          await evaluate("document.body.style.backgroundColor = 'Canvas'");
          const paint = (selector: string) => evaluate(`(() => {
            const style = getComputedStyle(document.querySelector('${selector}'));
            const canvas = getComputedStyle(document.body).backgroundColor;
            const painted = color => !['none', 'transparent', 'rgba(0, 0, 0, 0)'].includes(color);
            return {
              canvas,
              fill: painted(style.fill) && Number(style.fillOpacity) > 0 ? style.fill : null,
              stroke: painted(style.stroke) && Number(style.strokeOpacity) > 0 && parseFloat(style.strokeWidth) > 0
                ? [style.stroke, style.strokeWidth, style.strokeDasharray] : null,
              outline: style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0 && painted(style.outlineColor)
                ? style.outlineColor : null,
            };
          })()`);
          for (const [type, kind] of [['column', 'shape'], ['donut', 'slice'], ['line', 'line']]) {
            await evaluate(`window.updateChart('${type}', {interactive: true})`);
            const mark = await paint(`${host} [data-mark="${kind}"]`);
            assert.ok([mark.fill, mark.stroke?.[0]].some(color => color && color !== mark.canvas),
              `${adapter} ${kind} has visible paint against Canvas`);
          }
          const dotMark = `${host} [data-mark="dot"][data-has-hit]`;
          const restingDot = await paint(dotMark);
          assert.ok(restingDot.stroke && restingDot.stroke[0] !== restingDot.canvas, `${adapter} dot is visible`);
          const restingHit = await paint(point);
          assert.deepEqual([restingHit.fill, restingHit.stroke, restingHit.outline], [null, null, null],
            `${adapter} resting hit target is invisible`);
          await pressReferenceKey(send, 'Tab');
          await evaluate(`document.querySelector('${point}').focus()`);
          assert.equal(await evaluate(`document.querySelector('${point}').matches(':focus-visible')`), true);
          const focusedHit = await paint(point);
          assert.ok([focusedHit.outline, focusedHit.stroke?.[0]].some(color => color && color !== focusedHit.canvas),
            `${adapter} keyboard focus paints a visible cue`);
          await pressReferenceKey(send, 'Enter');
          await expectPressed('true');
          await evaluate('document.activeElement.blur()');
          const selectedDot = await paint(`${dotMark}[data-selected]`);
          assert.ok(selectedDot.stroke && selectedDot.stroke[0] !== selectedDot.canvas, `${adapter} selected dot is visible`);
          assert.notDeepEqual(selectedDot.stroke, restingDot.stroke, `${adapter} selection remains visible after blur`);
          await send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'no-preference'}]});
        }
      });
    } finally { await rm(dir, {recursive: true, force: true, maxRetries: 8, retryDelay: 100}); }
  });
