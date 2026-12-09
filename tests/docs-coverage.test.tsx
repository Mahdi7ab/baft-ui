import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {catalogSections, componentCatalog, type CatalogComponent} from '../examples/component-catalog';
import {categoryHref, componentHref, pageHref} from '../examples/routes';
import {browser, chooseDocsFramework, waitFor, withReferenceBrowser} from './helpers/reference-browser';

const frameworks = [
  {name: 'React', extension: 'tsx', exportFor: (component: CatalogComponent) => component.reactExport},
  {name: 'Angular', extension: 'component.ts', exportFor: (component: CatalogComponent) => component.angularExport},
] as const;

function sourceFile({category, id}: CatalogComponent, extension: string) {
  // Button was the first standalone guide and predates the per-category source folders.
  const stem = id === 'button' ? 'docs-button-example' : `docs-${category}/${id}`;
  return new URL(`../examples/${stem}.${extension}`, import.meta.url);
}

const componentName = ({nameEn, id}: CatalogComponent) => `${nameEn} (${id})`;
const directoryLinks = `Array.from(document.querySelectorAll('main .ref-docs-directory a'), link => link.getAttribute('href'))`;

// Exercise the actual Vite routes and lazy guides, not just the route definitions or source files.
test('every public component has a browsable guide, a rendered preview and code for its adapters',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000}, async t => {
    await withReferenceBrowser(async ({base, send, evaluate}) => {
      async function open(href: string, page: string, heading: string, label: string) {
        assert.equal((await send('Page.navigate', {url: base + href})).errorText, undefined, `${label}: cannot open ${href}`);
        await waitFor(`${label}: page ${href}`, async () => await evaluate(`(() => {
          const content = document.querySelector('main [data-page]');
          return location.hash === ${JSON.stringify(href)} && content?.dataset.page === ${JSON.stringify(page)} &&
            content.querySelector('h1')?.textContent === ${JSON.stringify(heading)};
        })()`) || undefined);
      }

      await open(pageHref('docs'), 'docs', 'مستندات', 'Docs index');
      const categoryLinks: string[] = await evaluate(directoryLinks);
      const listedByCategory = new Map<string, string[]>();
      for (const {id, label} of catalogSections) {
        await t.test(`category ${id}`, async () => {
          const href = categoryHref(id);
          assert.ok(categoryLinks.includes(href), `Docs index is missing category ${id}`);
          await open(href, 'doc-category', label, `Category ${id}`);
          listedByCategory.set(id, await evaluate(directoryLinks));
        });
      }

      for (const component of componentCatalog) {
        const label = componentName(component);
        await t.test(label, async () => {
          const href = componentHref(component.id);
          assert.ok(listedByCategory.get(component.category)?.includes(href),
            `${label}: no component link in docs category ${component.category}`);
          await open(href, 'doc-component', component.nameFa, label);

          const guideState = await waitFor(`${label}: mounted component guide`, async () => await evaluate(`(() => {
            if (document.querySelector('main .ref-docs-example')) return 'ready';
            const loading = document.querySelector('main .ref-docs > p[role="status"]');
            return loading ? undefined : 'missing';
          })()`));
          assert.equal(guideState, 'ready', `${label}: docs page has no component guide`);

          await waitFor(`${label}: visible live example in the preview tab`, async () => await evaluate(`(() => {
            const root = document.querySelector('main .ref-docs-example');
            const tab = root.querySelector(':scope > [role="tablist"] > [aria-selected="true"]');
            const panel = tab && document.getElementById(tab.getAttribute('aria-controls'));
            if (tab?.textContent.trim() !== 'پیش‌نمایش' || !panel?.matches('[role="tabpanel"]:not([hidden])')) return false;

            // An empty styled wrapper, hidden content or a source listing is not a live preview.
            const ignored = 'style, script, template, pre, code, [hidden]';
            const isVisible = element => !element.closest(ignored) && element.checkVisibility({visibilityProperty: true, opacityProperty: true});
            const hasSize = element => {
              const {width, height} = element.getBoundingClientRect();
              return width > 0 && height > 0;
            };
            function hasExample(container) {
              if ([...container.querySelectorAll('button, input, select, textarea, img, svg, canvas, progress, meter')]
                .some(element => isVisible(element) && hasSize(element))) return true;
              const owner = container.ownerDocument;
              const walker = owner.createTreeWalker(container, NodeFilter.SHOW_TEXT);
              const range = owner.createRange();
              while (walker.nextNode()) {
                const node = walker.currentNode;
                if (!node.textContent.trim() || !isVisible(node.parentElement)) continue;
                range.selectNodeContents(node);
                if ([...range.getClientRects()].some(rect => rect.height > 0 && rect.width > 0)) return true;
              }
              return false;
            }
            // Loading and unavailable notices are not live examples.
            const angular = panel.querySelector('[data-angular-component="${component.id}"]');
            if (!angular || angular.querySelector(':scope > [role="status"]')) return false;
            // App Shell can use a local frame to isolate its main landmark.
            return hasExample(angular) || [...angular.querySelectorAll('iframe')].some(frame =>
              isVisible(frame) && hasSize(frame) && frame.contentDocument?.body && hasExample(frame.contentDocument.body));
          })()`) || undefined);

          if (component.id === 'date-time-picker') {
            const preview = '[data-angular-component="date-time-picker"]';
            const switcher = `${preview} .ref-docs-calendar-setting select`;
            const submittedModel = `${preview} [role="status"] bdi`;
            const original = await evaluate(`document.querySelector(${JSON.stringify(submittedModel)}).textContent`);
            assert.equal(original, '2025-03-21T09:30');
            for (const [calendar, year] of [['gregorian', '۲۰۲۵'], ['islamic-civil', '۱۴۴۶'], ['jalali', '۱۴۰۴']]) {
              await evaluate(`(() => {
                const select = document.querySelector(${JSON.stringify(switcher)});
                select.value = ${JSON.stringify(calendar)};
                select.dispatchEvent(new Event('change', {bubbles: true}));
              })()`);
              await waitFor(`calendar demo displays ${calendar}`, async () => await evaluate(`
                document.querySelector('${preview} .bf-date-picker__trigger')?.textContent.includes(${JSON.stringify(year)})
              `) || undefined);
              assert.equal(await evaluate(`document.querySelector(${JSON.stringify(submittedModel)}).textContent`), original);
            }
          }

          const codeOpened = await evaluate(`(() => {
            const list = document.querySelector('main .ref-docs-example > [role="tablist"]');
            const code = list && [...list.querySelectorAll('[role="tab"]')].find(tab => tab.textContent.trim() === 'کد');
            code?.click();
            return !!code;
          })()`);
          assert.equal(codeOpened, true, `${label}: code tab is missing`);
          for (const framework of frameworks.filter(framework => framework.exportFor(component) !== null)) {
            const scope = `${label}: ${framework.name}`;
            await chooseDocsFramework(evaluate, framework.name);
            const snippets: {framework: string; source: string; copyable: boolean}[] = await waitFor(`${scope}: visible code tab`, async () =>
              evaluate(`(() => {
                const root = document.querySelector('main .ref-docs-example');
                const tab = [...root.querySelectorAll(':scope > [role="tablist"] > [aria-selected="true"]')]
                  .find(tab => tab.textContent.trim() === 'کد');
                const panel = tab && document.getElementById(tab.getAttribute('aria-controls'));
                if (!panel?.matches('[role="tabpanel"]:not([hidden])')) return undefined;
                const visible = element => element?.checkVisibility({visibilityProperty: true, opacityProperty: true});
                return [...panel.querySelectorAll('[data-framework]')].map(snippet => {
                  const code = snippet.querySelector('pre code');
                  const copy = snippet.querySelector('button:not(:disabled):not([aria-disabled="true"])');
                  return {framework: snippet.dataset.framework, source: visible(code) ? code.textContent : '', copyable: !!visible(copy)};
                });
              })()`));
            assert.deepEqual(snippets.map(snippet => snippet.framework), [framework.name], `${scope} must show only the selected example`);
            const [{source, copyable}] = snippets;
            assert.ok(source.trim(), `${scope} example is empty`);
            assert.ok(copyable, `${scope} example has no enabled copy button`);
            const file = sourceFile(component, framework.extension);
            const expected = await readFile(file, 'utf8').catch(error => {
              throw new Error(`${scope} source file could not be read: ${file.pathname}`, {cause: error});
            });
            assert.equal(source, expected, `${scope} snippet does not match its example source`);
          }
        });
      }
    });
  });
