import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {componentHref} from '../examples/routes';
import {demos} from '../examples/vue-demos/editing';
import {browser, chooseDocsFramework, waitFor, withReferenceBrowser} from './helpers/reference-browser';

const pickers = [
  {id: 'date-picker', en: ['Year', 'Month', 'Day'], fa: ['سال', 'ماه', 'روز'], model: ['2025-03-21']},
  {id: 'time-picker', en: ['Hour', 'Minute'], fa: ['ساعت', 'دقیقه'], model: ['09:30']},
  {id: 'date-range-picker', model: ['2025-03-21', '2025-03-25'],
    en: ['Start year', 'Start month', 'Start day', 'End year', 'End month', 'End day'],
    fa: ['سال آغاز', 'ماه آغاز', 'روز آغاز', 'سال پایان', 'ماه پایان', 'روز پایان']},
  {id: 'date-time-picker', model: ['2025-03-21T09:30'],
    en: ['Year', 'Month', 'Day', 'Hour', 'Minute'], fa: ['سال', 'ماه', 'روز', 'ساعت', 'دقیقه']},
] as const;

// React demonstrates Solar Hijri in both languages; the English Vue demo starts in Gregorian.
const displays = {
  fa: {date: ['۱۴۰۴', 'فروردین', '۱'], endDay: '۵', time: ['۰۹', '۳۰']},
  React: {date: ['1404', 'Farvardin', '1'], endDay: '5', time: ['09', '30']},
  Vue: {date: ['2025', 'March', '21'], endDay: '25', time: ['09', '30']},
};

test('English picker snippets opt in to English without changing the Persian defaults', async () => {
  for (const {id} of pickers) {
    const react = (suffix: string) => readFile(new URL(`../examples/docs-editing/${id}${suffix}.tsx`, import.meta.url), 'utf8');
    for (const code of [await react('.en'), demos[id].english.code]) {
      assert.match(code, /<Baft\w+Picker\b[^>]*\blocale="en"/, id);
    }
    for (const code of [await react(''), demos[id].code]) assert.doesNotMatch(code, /\blocale=/, id);
  }
});

test('React and Vue previews localize picker parts, not the display calendar or civil model',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    for (const lang of ['en', 'fa'] as const) for (const {id, model, ...labels} of pickers) {
      await send('Page.navigate', {url: `${base}?lang=${lang}${componentHref(id)}`});
      for (const framework of ['Vue', 'React'] as const) {
        const context = `${framework} ${id} ${lang}`;
        await chooseDocsFramework(evaluate, framework);
        const host = framework === 'Vue' ? `[data-vue-component="${id}"]` : '.ref-docs-editing-example';
        const preview = await waitFor(context, () => evaluate(String.raw`(() => {
          const picker = document.querySelector('${host} [lang="${lang}"] .bf-calendar');
          if (!picker) return;
          const parts = [...picker.querySelectorAll('select')];
          return {
            labels: parts.map(part => part.labels[0].firstChild.textContent.trim()),
            selected: parts.map(part => part.selectedOptions[0].textContent),
            untranslated: /\p{Script=Arabic}/u.test(picker.textContent),
            model: [...picker.parentElement.querySelectorAll('[role=status] bdi')].map(el => el.textContent),
          };
        })()`));
        assert.deepEqual(preview.model, model, context);
        assert.deepEqual(preview.labels, labels[lang], context);
        if (lang === 'en') assert.equal(preview.untranslated, false, context);
        const {date, endDay, time} = displays[lang === 'fa' ? 'fa' : framework];
        const expected = {
          'date-picker': date, 'time-picker': time, 'date-time-picker': [...date, ...time],
          'date-range-picker': [...date, date[0], date[1], endDay],
        };
        assert.deepEqual(preview.selected, expected[id], context);
      }
    }
  }, {workspaceLanguage: 'en'}));
