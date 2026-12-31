import assert from 'node:assert/strict';
import test from 'node:test';
import {componentCatalog} from '../examples/component-catalog';
import {componentHref} from '../examples/routes';
import {browser, chooseDocsFramework, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('Record Details previews and copied code follow the app language without changing route or framework',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    const route = '#/docs/components/record-details';
    await send('Page.navigate', {url: base + route});
    const wait = (description: string, expression: string) => waitFor(description, async () => await evaluate(expression) || undefined);
    const preview = (wrapper: string, language: string, direction: string, text: string) => wait(`${wrapper} ${language} example`, `(() => {
      const sample = document.querySelector(${JSON.stringify(`${wrapper} [data-example="record-details"]`)})
        ?? document.querySelector(${JSON.stringify(`${wrapper} .bf-record-details`)});
      return sample?.closest('[lang]').lang === '${language}' &&
        getComputedStyle(sample).direction === '${direction}' && sample.textContent.includes('${text}');
    })()`);
    const guide = '.ref-docs-example';
    const react = `${guide} > [role="tabpanel"]:not([hidden])`;
    const angular = '[data-angular-component="record-details"]';
    const vue = '[data-vue-component="record-details"]';
    const selectTab = (name: string) => evaluate(`Array.from(document.querySelectorAll('${guide} > [role="tablist"] > [role="tab"]'))
      .find(tab => tab.textContent === ${JSON.stringify(name)}).click()`);
    await preview(angular, 'en', 'ltr', 'Delivery receipt number');
    await chooseDocsFramework(evaluate, 'React');
    await preview(react, 'en', 'ltr', 'Delivery receipt number');
    await chooseDocsFramework(evaluate, 'Vue');
    await preview(vue, 'en', 'ltr', 'Tracking number');
    await selectTab('Code');
    await evaluate(`Object.defineProperty(navigator, 'clipboard', {value: {writeText: async text => { window.copiedExample = text; }}})`);

    for (const framework of ['React', 'Angular', 'Vue']) {
      await chooseDocsFramework(evaluate, framework);
      const selector = JSON.stringify(`.ref-docs-snippet[data-framework="${framework}"]`);
      const source = await wait(`${framework} English source`, `document.querySelector(${selector} + ' pre code')?.textContent`);
      assert.match(source, framework === 'Vue' ? /Tracking number/ : /Delivery receipt number/);
      assert.doesNotMatch(source, /\p{Script=Arabic}/u);
      await evaluate(`document.querySelector(${selector} + ' button').click()`);
      assert.equal(await evaluate('window.copiedExample'), source);
    }

    await evaluate(`document.querySelector('.ref-appearance-trigger').click()`);
    await wait('settings language', `!!document.querySelector('dialog[open] select[name="language"]')`);
    await evaluate(`(() => {
      const setting = document.querySelector('dialog[open] select[name="language"]');
      setting.value = 'fa';
      setting.dispatchEvent(new Event('change', {bubbles: true}));
    })()`);
    await evaluate(`document.querySelector('dialog[open] .ref-appearance-close').click()`);
    assert.equal(await evaluate('location.hash'), route);
    assert.equal(await evaluate(`document.querySelector('select[name="docs-framework"]').value`), 'Vue');
    await wait('Persian Vue source', `document.querySelector('.ref-docs-snippet[data-framework="Vue"] code')?.textContent.includes('شمارهٔ پیگیری')`);
    await selectTab('پیش‌نمایش');
    await preview(vue, 'fa', 'rtl', 'شمارهٔ پیگیری');
    await chooseDocsFramework(evaluate, 'React');
    await preview(react, 'fa', 'rtl', 'شمارهٔ رسید تحویل');
    await chooseDocsFramework(evaluate, 'Angular');
    await preview(angular, 'fa', 'rtl', 'شمارهٔ رسید تحویل');
  }, {workspaceLanguage: 'en'}));


test('Gallery previews use the selected language without closing the open sample',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    await send('Page.navigate', {url: base + '#/gallery'});
    const row = `document.querySelector('.ref-library-name[href="#/docs/components/button"]')?.closest('li')`;
    await waitFor('Button gallery row', async () => await evaluate(`!!(${row})`) || undefined);
    await evaluate(`(() => {
      const details = (${row}).querySelector('details');
      if (!details.open) details.querySelector('summary').click();
      details.scrollIntoView({block: 'center'});
    })()`);
    await waitFor('mounted Button preview', async () => await evaluate(`!!(${row}).querySelector('details[open] .ref-library-sample button')`) || undefined);
    const readSample = () => evaluate(`(() => {
      const sample = (${row}).querySelector('details[open] .ref-library-sample');
      return sample && [sample.lang, sample.dir, sample.textContent.trim()];
    })()`);
    assert.deepEqual(await readSample(), ['en', 'ltr', 'Place order']);
    await evaluate(`document.querySelector('.ref-appearance-trigger').click()`);
    await waitFor('language setting', async () => await evaluate(`!!document.querySelector('dialog[open] select[name="language"]')`) || undefined);
    await evaluate(`(() => {
      const select = document.querySelector('dialog[open] select[name="language"]');
      select.value = 'fa';
      select.dispatchEvent(new Event('change', {bubbles: true}));
    })()`);
    await waitFor('Persian Button preview', async () => (await readSample())?.[0] === 'fa' || undefined);
    assert.deepEqual(await readSample(), ['fa', 'rtl', 'ثبت سفارش']);
  }, {workspaceLanguage: 'en'}));


test('every component guide serves its English preview and available React and Angular source',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    for (const component of componentCatalog) {
      const route = componentHref(component.id);
      await send('Page.navigate', {url: base + route});
      await waitFor(`${component.id}: English preview`, async () => await evaluate(`(() => {
        const heading = document.querySelector('main h1');
        const tab = document.querySelector('.ref-docs-example [role="tab"][aria-selected="true"]');
        return heading?.textContent === ${JSON.stringify(component.nameEn)} && tab?.textContent === 'Preview' &&
          tab.closest('[lang]').lang === 'en' && getComputedStyle(tab).direction === 'ltr';
      })()`) || undefined);
      await evaluate(`Array.from(document.querySelectorAll('.ref-docs-example [role="tab"]')).find(tab => tab.textContent === 'Code').click()`);
      for (const framework of component.angularExport ? ['React', 'Angular'] : ['React']) {
        await chooseDocsFramework(evaluate, framework);
        const selector = JSON.stringify(`.ref-docs-snippet[data-framework="${framework}"] pre code`);
        const code = await waitFor(`${component.id}: ${framework} source`, async () =>
          await evaluate(`document.querySelector(${selector})?.textContent`) || undefined);
        // Error Summary intentionally demonstrates parsing Persian and Arabic-Indic numerals.
        assert.doesNotMatch(code.replace('/[۰-۹٠-٩]/g', '').replace("digit >= '۰'", ''), /\p{Script=Arabic}/u,
          `${component.id}: untranslated ${framework} copy`);
      }
    }
  }, {workspaceLanguage: 'en'}));
