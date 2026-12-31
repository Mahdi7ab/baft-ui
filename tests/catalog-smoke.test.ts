import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import test from 'node:test';
import {chromium, type Page} from '@playwright/test';
import type axe from 'axe-core';
import {componentCatalog} from '../examples/component-catalog';
import {assertPagesRevision} from './helpers/pages-revision';
import {startPagesServer} from './helpers/pages-server';
import {luminance} from './helpers/form-danger';
import {browser} from './helpers/reference-browser';

const axeSource = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const frameworks = ['Angular', 'React', 'Vue'] as const;
const variants = [
  {lang: 'en', dir: 'ltr', theme: 'light', heading: 'Accessibility'},
  {lang: 'fa', dir: 'rtl', theme: 'dark', heading: 'دسترس‌پذیری'},
] as const;
const panel = '.ref-docs-example > [role=tabpanel]:not([hidden])';

/** Inspect the rendered component, not a lazy-loading notice or an inactive tab. */
async function inspectPreview(page: Page, lang: 'en' | 'fa') {
  return page.locator(panel).evaluate(async (preview, lang) => {
    await document.fonts.ready;
    const docs = preview.closest<HTMLElement>('.ref-docs')!;
    const previewBox = preview.getBoundingClientRect();
    const outside = Array.from(preview.querySelectorAll('*')).filter(node => {
      const box = node.getBoundingClientRect();
      if (box.width <= 1 || box.height <= 1 || (box.left >= previewBox.left - 1 && box.right <= previewBox.right + 1)) return false;
      // A wide grid or code block may scroll inside its own viewport.
      for (let parent = node.parentElement; parent && parent !== preview.parentElement; parent = parent.parentElement) {
        if (getComputedStyle(parent).overflowX !== 'visible') return false;
      }
      return true;
    }).map(node => node.tagName + '.' + node.className).slice(0, 3);
    const messages = [docs.innerText, ...Array.from(docs.querySelectorAll('[aria-label],[placeholder]'),
      node => `${node.getAttribute('aria-label') ?? ''} ${node.getAttribute('placeholder') ?? ''}`)];
    const unexpected = lang === 'en' ? messages.join('\n').split('\n').filter(line => /\p{Script=Arabic}/u.test(line)) : [];
    const audit = await (window as Window & {axe: typeof axe}).axe.run(preview, {
      runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']},
      resultTypes: ['violations', 'incomplete'],
    });
    return {
      overflow: Math.max(document.documentElement.scrollWidth - innerWidth, preview.scrollWidth - preview.clientWidth),
      outside,
      unexpected: unexpected.slice(0, 3).map(text => text.trim().slice(0, 120)),
      missingCopy: Array.from(docs.querySelectorAll('.ref-docs-usage, .ref-docs-api dd p')).some(node => !node.textContent?.trim()),
      violations: audit.violations.map(({id, nodes}) => ({id, first: nodes[0].html.slice(0, 140), reason: nodes[0].failureSummary})),
      incomplete: audit.incomplete.map(({id}) => id),
    };
  }, lang);
}

// axe may not resolve the background behind a wrapped label next to a remove icon.
// Check the actual solid fill and text pair independently, in every framework and theme.
async function checkChip(page: Page) {
  const colors = await page.locator(panel).locator('.bf-chip:has(> button)').first().evaluate(chip => {
    const text = chip.querySelector('span')!;
    const remove = chip.querySelector('button')!;
    const label = text.getBoundingClientRect();
    const icon = remove.getBoundingClientRect();
    return {foreground: getComputedStyle(text).color, background: getComputedStyle(chip).backgroundColor,
      overlap: Math.min(label.right, icon.right) - Math.max(label.left, icon.left),
      removeName: remove.getAttribute('aria-label'), label: text.textContent!.trim(),
      decorativeIcon: !!remove.querySelector('svg[aria-hidden=true][focusable=false]')};
  });
  assert.ok(colors.label && colors.removeName?.includes(colors.label), JSON.stringify(colors));
  assert.ok(colors.decorativeIcon, 'Remove icon must not compete with the button name');
  assert.ok(colors.overlap <= 0, 'Remove control must not cover the chip label');
  assert.match(colors.background, /^rgb\(/, 'Expected a solid chip background');
  const [low, high] = [colors.foreground, colors.background].map(luminance).sort((a, b) => a - b);
  const ratio = (high + 0.05) / (low + 0.05);
  assert.ok(ratio >= 4.5, 'Chip contrast: ' + ratio);
  return ratio;
}

// Scrolled labels and icon buttons can be outside axe's visible area.
// Verify their actual foreground and solid ancestor background in both themes.
async function checkTextContrast(page: Page, component: string, selector: string) {
  const colors = await page.locator(panel).locator(component).evaluate((root, selector) => {
    // Computed color-mix values can use color(srgb ...) syntax.
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 1;
    const context = canvas.getContext('2d', {willReadFrequently: true})!;
    return [...root.querySelectorAll(selector)]
      .filter(el => el.textContent?.trim()).map(el => {
        let parent: Element | null = el, background = '';
        while (parent) {
          background = getComputedStyle(parent).backgroundColor;
          if (background !== 'rgba(0, 0, 0, 0)' && background !== 'transparent') break;
          parent = parent.parentElement;
        }
        const [foreground, normalizedBackground] = [getComputedStyle(el).color, background].map(color => {
          context.clearRect(0, 0, 1, 1); context.fillStyle = color; context.fillRect(0, 0, 1, 1);
          const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
          return a === 255 ? `rgb(${r}, ${g}, ${b})` : color;
        });
        return {text: el.textContent?.trim(), foreground, background: normalizedBackground};
      });
  }, selector);
  assert.ok(colors.length, `Expected text in ${component}`);
  for (const {text, foreground, background} of colors) {
    assert.match(background, /^rgb\(/, `Expected a solid background for ${text}`);
    const [low, high] = [foreground, background].map(luminance).sort((a, b) => a - b);
    assert.ok((high + .05) / (low + .05) >= 4.5, `${component} text contrast: ${text}`);
  }
}

async function checkPaginationNames(page: Page, lang: 'en' | 'fa') {
  const buttons = await page.locator(panel).locator('.bf-pagination button').evaluateAll(nodes =>
    nodes.filter(el => el.getClientRects().length).map(el => ({
      text: el.textContent?.trim(), name: el.getAttribute('aria-label'), current: el.getAttribute('aria-current') === 'page',
    })));
  assert.ok(buttons.length >= 3);
  assert.equal(buttons.filter(button => button.current).length, 1);
  for (const button of buttons) assert.ok(button.name && button.text && button.name.includes(button.text), JSON.stringify(button));
  assert.equal(buttons[0].name, lang === 'en' ? 'Previous page' : 'صفحهٔ قبل');
  assert.equal(buttons.at(-1)?.name, lang === 'en' ? 'Next page' : 'صفحهٔ بعد');
}

// axe cannot compare localized numeral glyphs reliably. Check the actual names.
async function checkCalendarNames(page: Page) {
  const days = await page.locator(panel).locator('.bf-date-picker__days button').evaluateAll(nodes =>
    nodes.map(node => ({text: node.textContent?.trim(), name: node.getAttribute('aria-label')})));
  assert.ok(days.length > 0);
  for (const day of days) assert.ok(day.text && day.name?.includes(day.text), JSON.stringify(day));
}

async function checkScheduleNames(page: Page) {
  const days = await page.locator(panel).locator('.bf-schedule__grid button').evaluateAll(nodes =>
    nodes.map(node => ({number: node.querySelector('span')?.textContent?.trim(),
      name: node.getAttribute('aria-label'), tabIndex: node.getAttribute('tabindex')})));
  assert.ok(days.length >= 28);
  assert.equal(days.filter(day => day.tabIndex === '0').length, 1);
  for (const day of days) assert.ok(day.number && day.name?.includes(day.number), JSON.stringify(day));
}

// Text entry should remain at least as large as the user's root text size.
async function checkInputTextSize(page: Page, id: 'input' | 'textarea' | 'select') {
  const sizes = await page.locator(panel).locator('input, textarea, select').evaluateAll(nodes => ({
    root: parseFloat(getComputedStyle(document.documentElement).fontSize),
    controls: nodes.map(node => parseFloat(getComputedStyle(node).fontSize)),
  }));
  assert.ok(sizes.controls.length, id);
  for (const size of sizes.controls) assert.ok(size >= sizes.root, `${id}: ${size}px is smaller than ${sizes.root}px`);
}

async function checkRingContrast(page: Page) {
  const colors = await page.locator(panel).locator('.bf-progress-ring').evaluate(root => ({
    track: getComputedStyle(root.querySelector('.bf-ring-track')!).stroke,
    fill: getComputedStyle(root.querySelector('.bf-ring-fill')!).stroke,
    surface: getComputedStyle(root.querySelector('.bf-ring-graphic span')!).backgroundColor,
  }));
  for (const color of [colors.track, colors.fill]) {
    const [low, high] = [color, colors.surface].map(luminance).sort((a, b) => a - b);
    assert.ok((high + .05) / (low + .05) >= 3, `Progress ring graphic: ${color} on ${colors.surface}`);
  }
}

async function checkScheduleGraphics(page: Page, id: 'pareto-chart' | 'gantt-chart') {
  const colors = await page.locator(panel).evaluate((preview, id) => {
    const root = preview.querySelector(id === 'pareto-chart' ? '.bf-pareto' : '.bf-gantt')!;
    let parent: Element | null = root, background = '';
    while (parent) {
      background = getComputedStyle(parent).backgroundColor;
      if (background !== 'rgba(0, 0, 0, 0)' && background !== 'transparent') break;
      parent = parent.parentElement;
    }
    if (id === 'pareto-chart') return {background, marks: [
      getComputedStyle(root.querySelector('.bf-pareto__bar')!).fill,
      getComputedStyle(root.querySelector('.bf-pareto__line')!).stroke,
    ]};
    const bar = root.querySelector('.bf-gantt__bar')!;
    return {background: getComputedStyle(bar).backgroundColor, marks: [getComputedStyle(bar).borderInlineStartColor]};
  }, id);
  for (const mark of colors.marks) {
    const [low, high] = [mark, colors.background].map(luminance).sort((a, b) => a - b);
    assert.ok((high + .05) / (low + .05) >= 3, id + ' graphic contrast: ' + mark + ' on ' + colors.background);
  }
}

async function checkDivergingGraphics(page: Page) {
  const tracks = await page.locator(panel).locator('.bf-diverging__track').evaluateAll(nodes => nodes
    .map(track => ({background: getComputedStyle(track).backgroundColor,
      tone: track.querySelector('i')?.getAttribute('data-tone'), bar: getComputedStyle(track.querySelector('i')!).backgroundColor})));
  for (const {background, tone, bar} of tracks.filter(track => track.tone === 'positive' || track.tone === 'negative')) {
    const [low, high] = [background, bar].map(luminance).sort((a, b) => a - b);
    assert.ok((high + .05) / (low + .05) >= 3, `${tone} bar contrast: ${bar} on ${background}`);
  }
}

async function checkRankGraphics(page: Page) {
  const {background, lines} = await page.locator(panel).locator('.bf-bump').evaluate(root => {
    let parent: Element | null = root, background = '';
    while (parent) {
      background = getComputedStyle(parent).backgroundColor;
      if (background !== 'rgba(0, 0, 0, 0)' && background !== 'transparent') break;
      parent = parent.parentElement;
    }
    return {background, lines: [...root.querySelectorAll('.bf-bump__line')].map(line => getComputedStyle(line).stroke)};
  });
  for (const line of lines) {
    const [low, high] = [background, line].map(luminance).sort((a, b) => a - b);
    assert.ok((high + .05) / (low + .05) >= 3, `Rank line contrast: ${line} on ${background}`);
  }
}

async function outsidePreview(page: Page) {
  return page.locator(panel).evaluate(preview => {
    const box = preview.getBoundingClientRect();
    const result: string[] = [];
    for (const node of preview.querySelectorAll('*')) {
      const rect = node.getBoundingClientRect(), style = getComputedStyle(node);
      if (rect.width <= 1 || rect.height <= 1 || style.visibility === 'hidden' || node.closest('[hidden],[aria-hidden=true]') ||
        style.clipPath !== 'none' || style.position === 'absolute' || style.position === 'fixed') continue;
      // Wide tables and code can scroll inside their own viewport.
      let contained = false;
      for (let parent = node.parentElement; parent && parent !== preview; parent = parent.parentElement) {
        const parentStyle = getComputedStyle(parent);
        if (parentStyle.overflowX !== 'visible' || parentStyle.clipPath !== 'none' || parent.hidden) { contained = true; break; }
      }
      if (!contained && (rect.left < box.left - 2 || rect.right > box.right + 2)) {
        result.push(`${node.tagName}.${node.getAttribute('class') ?? ''}`);
        if (result.length === 5) break;
      }
    }
    return result;
  });
}

test('built component guides at 320px: language, layout and automated accessibility checks', {timeout: 300_000}, async t => {
  assert.ok(browser, 'Set CHROME_BIN to an installed Chrome or Chromium executable');
  const pages = await startPagesServer();
  t.after(() => pages.close());
  if (process.env.BAFT_REQUIRE_PAGES_REVISION === '1') await assertPagesRevision(pages.base);
  const chrome = await chromium.launch({executablePath: browser});
  t.after(() => chrome.close());
  for (const framework of frameworks) for (const {lang, dir, theme, heading} of variants) {
    await t.test(`${framework} ${lang} ${theme}: ${componentCatalog.length} previews`, async t => {
      const page = await chrome.newPage({viewport: {width: 320, height: 810}, reducedMotion: 'reduce'});
      t.after(() => page.close());
      const failures: string[] = [];
      const incomplete = new Map<string, string[]>();
      page.on('pageerror', error => failures.push(`${page.url()}: ${error.message}`));
      await page.addInitScript(({framework, theme}) => {
        localStorage.setItem('baft.docs.framework', framework);
        localStorage.setItem('baft.workbench.theme', theme);
      }, {framework, theme});
      await page.goto(`${pages.base}?lang=${lang}#/docs/components/button`);
      await page.addScriptTag({path: axeSource});
      await page.locator(`.ref-app[lang=${lang}][dir=${dir}] > .bf-shell[data-theme=${theme}]`).waitFor();
      assert.equal(await page.locator('header select[name=docs-framework]').inputValue(), framework);
      for (const {id, nameEn, nameFa} of componentCatalog) {
        await page.evaluate(id => { location.hash = `#/docs/components/${id}`; }, id);
        const ready = framework === 'Angular' ? `[data-angular-component="${id}"]:not(:has(> [role=status])) > div > div > *`
          : framework === 'Vue' ? `[data-vue-component="${id}"] .ref-vue-mount[data-v-app] > *` : ':scope > *';
        await page.waitForFunction(({panel, ready, title}) => {
          return document.querySelector('main h1')?.textContent?.trim() === title && !!document.querySelector(panel)?.querySelector(ready);
        }, {panel, ready, title: lang === 'en' ? nameEn : nameFa}, {timeout: 10_000}).catch(error => {
          throw new Error(`${id}: ${framework} preview failed to mount`, {cause: error});
        });
        assert.equal(await page.locator('.ref-docs h2').last().textContent(), heading, id);
        if (id === 'chip') t.diagnostic('Removable chip contrast: ' + (await checkChip(page)).toFixed(2) + ':1');
        if (id === 'chart') await checkTextContrast(page, '.bf-chart',
          'figcaption strong, figcaption span, .bf-chart-axis-y span, .bf-chart-axis-x span, .bf-chart-legend bdi, .bf-chart-scroll-hint, summary');
        if (id === 'waterfall-chart') await checkTextContrast(page, '.bf-waterfall',
          'figcaption strong, figcaption span, .bf-waterfall__heading strong, .bf-waterfall__heading span, .bf-waterfall__balance');
        if (id === 'funnel-chart') await checkTextContrast(page, '.bf-funnel',
          'figcaption strong, figcaption span, .bf-funnel__heading, .bf-funnel__details');
        if (id === 'bullet-chart') await checkTextContrast(page, '.bf-bullet',
          'figcaption strong, figcaption span, .bf-bullet__values dt, .bf-bullet__values dd, .bf-bullet__legend span');
        if (id === 'diverging-bar-chart') {
          await checkTextContrast(page, '.bf-diverging', 'figcaption strong, .bf-diverging__heading bdi, .bf-diverging__scale bdi, .bf-diverging__legend span');
          await checkDivergingGraphics(page);
        }
        if (id === 'slope-chart') await checkTextContrast(page, '.bf-slope',
          'figcaption, .bf-slope__periods bdi, .bf-slope__scale, .bf-slope__table th, .bf-slope__table td');
        if (id === 'dumbbell-chart') await checkTextContrast(page, '.bf-dumbbell',
          'figcaption, .bf-dumbbell__legend bdi, .bf-dumbbell__label, .bf-dumbbell__values dt, .bf-dumbbell__values dd, .bf-dumbbell__scale');
        if (id === 'range-band-chart') await checkTextContrast(page, '.bf-range-band',
          'figcaption, .bf-range-band__legend span, .bf-range-band__scale, .bf-range-band__ends bdi, summary');
        if (id === 'page-outline') await checkTextContrast(page, '.bf-page-outline',
          '.bf-page-outline__title, a');
        if (id === 'sync-status') await checkTextContrast(page, '.bf-sync-status',
          '.bf-sync-status__heading strong, .bf-sync-status__badge, .bf-sync-status__time, .bf-sync-status__retry');
        if (id === 'notification-inbox') await checkTextContrast(page, '.bf-inbox',
          'h2, button:not([aria-disabled=true]), .bf-inbox__count, .bf-inbox__badge, .bf-inbox__time');
        if (id === 'pivot-table') await checkTextContrast(page, '.bf-pivot', 'figcaption strong, figcaption span, th bdi, td bdi');
        if (id === 'cohort-table') await checkTextContrast(page, '.bf-cohort', 'figcaption strong, th, td strong, td small, td > bdi, .bf-cohort__hint');
        if (id === 'bump-chart') {
          await checkTextContrast(page, '.bf-bump', 'figcaption strong, .bf-bump__hint, .bf-bump__legend bdi, .bf-bump__axis-track span, .bf-bump__periods bdi, summary');
          await checkRankGraphics(page);
        }
        if (id === 'histogram-chart') await checkTextContrast(page, '.bf-histogram',
          'figcaption strong, figcaption span, .bf-histogram__axis bdi, summary');
        if (id === 'box-plot') await checkTextContrast(page, '.bf-box-plot',
          'figcaption strong, figcaption span, .bf-box-plot__values dt, .bf-box-plot__values dd');
        if (id === 'scatter-plot') await checkTextContrast(page, '.bf-scatter',
          'figcaption strong, .bf-scatter__axis-title, .bf-scatter__y-axis bdi, .bf-scatter__x-axis bdi, summary');
        if (id === 'pareto-chart') {
          await checkTextContrast(page, '.bf-pareto',
            'figcaption strong, .bf-pareto__total, .bf-pareto__legend > span, .bf-pareto__legend bdi, .bf-pareto__hint, summary');
          await checkScheduleGraphics(page, id);
        }
        if (id === 'gantt-chart') {
          await checkTextContrast(page, '.bf-gantt', 'figcaption strong, .bf-gantt__info > span, .bf-gantt__legend > span');
          await checkScheduleGraphics(page, id);
        }
        if (id === 'comparison-table') await checkTextContrast(page, '.bf-comparison-table',
          '.bf-comparison-table__title, .bf-comparison-table__hint, th, td');
        if (id === 'radar-chart') await checkTextContrast(page, '.bf-radar',
          'figcaption strong, .bf-radar__scale, .bf-radar__legend bdi, .bf-radar__axes strong, .bf-radar__axes li bdi, .bf-radar__axes li span, summary');
        if (id === 'sankey-chart') await checkTextContrast(page, '.bf-flow',
          'figcaption strong, .bf-flow__total, .bf-flow__label span, .bf-flow__hint, summary');
        if (id === 'color-picker') await checkTextContrast(page, '.bf-color-picker', '.bf-color-picker__hint');
        if (id === 'color-picker') await checkTextContrast(page, '.bf-color-picker', '.bf-color-picker__swatch bdi');
        if (id === 'color-contrast') await checkTextContrast(page, '.bf-contrast',
          'figcaption, .bf-contrast__ratio, .bf-contrast__colors dt, .bf-contrast__colors dd, .bf-contrast__table th, .bf-contrast__table td');
        if (id === 'lollipop-chart') {
          await checkTextContrast(page, '.bf-lollipop', 'figcaption, .bf-lollipop__label, .bf-lollipop__value, .bf-lollipop__scale');
          const graphics = await page.locator(panel).locator('.bf-lollipop').evaluate(root => {
            let parent: Element | null = root, background = '';
            while (parent) {
              background = getComputedStyle(parent).backgroundColor;
              if (background !== 'rgba(0, 0, 0, 0)' && background !== 'transparent') break;
              parent = parent.parentElement;
            }
            return {background, marks: [getComputedStyle(root.querySelector('.bf-lollipop__dot')!).backgroundColor,
              getComputedStyle(root.querySelector('.bf-lollipop__zero')!).borderInlineStartColor]};
          });
          for (const mark of graphics.marks) {
            const [low, high] = [mark, graphics.background].map(luminance).sort((a, b) => a - b);
            assert.ok((high + .05) / (low + .05) >= 3, `Lollipop mark contrast: ${mark} on ${graphics.background}`);
          }
        }
        if (id === 'search-input') await checkTextContrast(page, '.bf-search-input', 'label, small');
        if (id === 'copy-field') await checkTextContrast(page, '.bf-copy-field', 'label, button');
        if (id === 'text-highlight') await checkTextContrast(page, '.bf-text-highlight', 'mark');
        if (id === 'metric-change') await checkTextContrast(page, '.bf-metric-change', '.bf-metric-change__badge');
        if (id === 'duration-display') await checkTextContrast(page, '.bf-duration-display', 'time');
        if (id === 'bulk-action-bar') await checkTextContrast(page, '.bf-bulk-action-bar',
          '.bf-bulk-action-bar__count, button:not(:disabled):not([aria-disabled=true])');
        if (id === 'image-compare') {
          await checkTextContrast(page, '.bf-image-compare', 'figcaption, .bf-image-compare__labels span, .bf-image-compare__range');
          const layers = await page.locator(panel).locator('.bf-image-compare__stage').evaluate(stage => [
            getComputedStyle(stage).position, getComputedStyle(stage.querySelector('.bf-image-compare__before')!).position,
          ]);
          assert.deepEqual(layers, ['relative', 'absolute'], 'Comparison images must share one positioned stage');
        }
        if (id === 'password-requirements') await checkTextContrast(page, '.bf-password-requirements',
          'p, .bf-password-requirements__summary, li span, li small');
        if (id === 'availability-picker') await checkTextContrast(page, '.bf-availability',
          'legend, .bf-availability__zone, .bf-availability__day p, .bf-availability__slot bdi');
        if (id === 'date-range-presets') await checkTextContrast(page, '.bf-range-presets', 'legend, .bf-range-presets__option strong, .bf-range-presets__option small');
        if (id === 'time-zone-picker') await checkTextContrast(page, '.bf-time-zone', 'label, .bf-time-zone__hint');
        if (id === 'weekday-picker') await checkTextContrast(page, '.bf-weekdays', 'legend, .bf-weekdays__option span, .bf-weekdays__footer span');
        if (id === 'duration-picker') await checkTextContrast(page, '.bf-duration', 'label');
        if (id === 'rating-distribution') await checkTextContrast(page, '.bf-rating-distribution',
          '.bf-rating-distribution__title, .bf-rating-distribution__summary, .bf-rating-distribution__label, .bf-rating-distribution__values');
        if (id === 'range-slider') await checkTextContrast(page, '.bf-range-slider',
          'legend, .bf-range-slider__handle strong, .bf-range-slider__handle bdi');
        if (id === 'heatmap') await checkTextContrast(page, '.bf-heatmap',
          'figcaption strong, figcaption span, th bdi, td[data-level] bdi, .bf-heatmap-legend > span:not([aria-hidden])');
        if (id === 'calendar-heatmap') await checkTextContrast(page, '.bf-calendar-heatmap',
          'figcaption strong, figcaption > span, .bf-calendar-heatmap__month, .bf-calendar-heatmap__weekday, .bf-calendar-heatmap__legend span, .bf-calendar-heatmap__hint, summary');
        if (id === 'kanban-board') await checkTextContrast(page, '.bf-kanban',
          '.bf-kanban__title, .bf-kanban__hint, .bf-kanban__header h3, .bf-kanban__header > span, .bf-kanban__card-title strong, .bf-kanban__move span, .bf-kanban__empty');
        if (id === 'diff-viewer') await checkTextContrast(page, '.bf-diff-viewer',
          'header strong, header span, th, .bf-diff-viewer__number, .bf-diff-viewer__kind, code, .bf-diff-viewer__note');
        if (id === 'file-list') await checkTextContrast(page, '.bf-file-status-list',
          '.bf-file-status-list__title, .bf-file-status-list__name, .bf-file-status-list__meta > span, .bf-file-status-list__error');
        if (id === 'date-calendar') {
          await checkCalendarNames(page);
          await checkTextContrast(page, '.bf-date-calendar',
            'legend, .bf-date-picker__days th, .bf-date-picker__days button[aria-pressed=true], .bf-calendar-grid__help');
        }
        if (id === 'schedule-calendar') {
          await checkScheduleNames(page);
          await checkTextContrast(page, '.bf-schedule',
            '.bf-schedule__title, .bf-schedule__header strong, .bf-schedule__header button:enabled, .bf-schedule__grid th, .bf-schedule__grid button span, .bf-schedule__grid td > small, .bf-schedule__legend');
        }
        if (id === 'text-editor') await checkTextContrast(page, '.bf-editor',
          '.bf-editor-label, .bf-editor-content p, .bf-editor-content strong, .bf-editor-footer');
        if (id === 'action-bar') await checkTextContrast(page, '.bf-action-bar',
          '.bf-action-bar__label, button:not(:disabled):not([aria-disabled=true])');
        if (id === 'progress-ring') {
          await checkTextContrast(page, '.bf-progress-ring', '.bf-ring-graphic span, .bf-ring-label');
          await checkRingContrast(page);
        }
        if (id === 'pagination') await checkPaginationNames(page, lang);
        if (id === 'input' || id === 'textarea' || id === 'select') await checkInputTextSize(page, id);
        if (id === 'data-grid') await checkTextContrast(page, '.ui-data-grid', 'th, td, .bf-grid-sort');
        if (id === 'crud-table') await checkTextContrast(page, '.baft-crud',
          'th, td, .baft-crud-sort, .baft-crud-actions button, .baft-crud-scroll-hint');
        if (id === 'notification') {
          const dismiss = page.locator(panel).getByRole('button', {name: lang === 'en' ? 'Dismiss' : 'بستن', exact: true});
          assert.equal(await dismiss.locator('svg[aria-hidden=true][focusable=false]').count(), 1, 'Expected one named dismiss control with a decorative icon');
        }
        const {incomplete: uncertain, ...result} = await inspectPreview(page, lang);
        for (const rule of uncertain) {
          if (!incomplete.has(rule)) incomplete.set(rule, []);
          incomplete.get(rule)!.push(id);
        }
        if (result.overflow > 1 || result.outside.length || result.missingCopy || result.unexpected.length || result.violations.length) {
          failures.push(`${id}: ${JSON.stringify(result)}`);
        }
      }
      for (const [rule, ids] of incomplete) t.diagnostic(`Manual review (${rule}): ${ids.join(', ')}`);
      assert.deepEqual(failures, []);
    });
  }
});

test('built component guides reflow at 200% text size on a short screen', {timeout: 300_000}, async t => {
  assert.ok(browser, 'Set CHROME_BIN to an installed Chrome or Chromium executable');
  const pages = await startPagesServer();
  t.after(() => pages.close());
  const chrome = await chromium.launch({executablePath: browser});
  t.after(() => chrome.close());
  for (const framework of frameworks) for (const {lang, theme} of variants) {
    await t.test(`${framework} ${lang}: ${componentCatalog.length} enlarged previews`, async t => {
      const page = await chrome.newPage({viewport: {width: 320, height: 480}, reducedMotion: 'reduce'});
      t.after(() => page.close());
      const failures: string[] = [];
      page.on('pageerror', error => failures.push(`${page.url()}: ${error.message}`));
      await page.addInitScript(({framework, theme}) => {
        localStorage.setItem('baft.docs.framework', framework);
        localStorage.setItem('baft.workbench.theme', theme);
      }, {framework, theme});
      await page.goto(`${pages.base}?lang=${lang}#/docs/components/button`);
      await page.addStyleTag({content: 'html { font-size: 200% !important; }'});
      for (const {id, nameEn, nameFa} of componentCatalog) {
        await page.evaluate(id => { location.hash = `#/docs/components/${id}`; }, id);
        const ready = framework === 'Angular' ? `[data-angular-component="${id}"]:not(:has(> [role=status])) > div > div > *`
          : framework === 'Vue' ? `[data-vue-component="${id}"] .ref-vue-mount[data-v-app] > *` : ':scope > *';
        await page.waitForFunction(({panel, ready, title}) => document.querySelector('main h1')?.textContent?.trim() === title &&
          !!document.querySelector(panel)?.querySelector(ready), {panel, ready, title: lang === 'en' ? nameEn : nameFa}, {timeout: 10_000});
        const outside = await outsidePreview(page);
        if (outside.length) failures.push(`${id}: ${outside.join(', ')}`);
      }
      assert.deepEqual(failures, []);
    });
  }
});

test('touch previews remain within the component guide at 320px', {timeout: 300_000}, async t => {
  assert.ok(browser, 'Set CHROME_BIN to an installed Chrome or Chromium executable');
  const pages = await startPagesServer();
  t.after(() => pages.close());
  const chrome = await chromium.launch({executablePath: browser});
  t.after(() => chrome.close());
  for (const framework of frameworks) for (const {lang, theme} of variants) {
    await t.test(`${framework} ${lang}: ${componentCatalog.length} touch previews`, async t => {
      const page = await chrome.newPage({viewport: {width: 320, height: 810}, isMobile: true, hasTouch: true, deviceScaleFactor: 1, reducedMotion: 'reduce'});
      t.after(() => page.close());
      const failures: string[] = [];
      page.on('pageerror', error => failures.push(`${page.url()}: ${error.message}`));
      await page.addInitScript(({framework, theme}) => {
        localStorage.setItem('baft.docs.framework', framework);
        localStorage.setItem('baft.workbench.theme', theme);
      }, {framework, theme});
      await page.goto(`${pages.base}?lang=${lang}#/docs/components/button`);
      assert.equal(await page.evaluate(() => matchMedia('(pointer: coarse)').matches), true);
      for (const {id, nameEn, nameFa} of componentCatalog) {
        await page.evaluate(id => { location.hash = `#/docs/components/${id}`; }, id);
        const ready = framework === 'Angular' ? `[data-angular-component="${id}"]:not(:has(> [role=status])) > div > div > *`
          : framework === 'Vue' ? `[data-vue-component="${id}"] .ref-vue-mount[data-v-app] > *` : ':scope > *';
        await page.waitForFunction(({panel, ready, title}) => document.querySelector('main h1')?.textContent?.trim() === title &&
          !!document.querySelector(panel)?.querySelector(ready), {panel, ready, title: lang === 'en' ? nameEn : nameFa}, {timeout: 10_000});
        const outside = await outsidePreview(page);
        if (outside.length) failures.push(`${id}: ${outside.join(', ')}`);
      }
      assert.deepEqual(failures, []);
    });
  }
});
