import assert from 'node:assert/strict';
import test from 'node:test';
import {resolve} from 'node:path';
import {chromium, expect} from '@playwright/test';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('editor toolbars have one Tab stop, support RTL arrows and preserve the editing selection',
  {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
    const bundle = await build({bundle: true, write: false, nodePaths: [resolve('node_modules')],
      stdin: {resolveDir: process.cwd(), contents: `
        import {mountEditor} from './shared/editor';
        const editor = mountEditor(document.querySelector('main'), () => {}, () => {});
        window.configure = options => editor.configure(options);
        editor.configure({dir:'ltr', toolbar:['bold','italic','underline']}); editor.write('<p>alpha</p>');
      `}});
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage();
      await page.setContent('<button id="before">Before</button><main></main><button>After</button>');
      await page.addStyleTag({path: resolve('styles/tokens.css')});
      await page.addStyleTag({path: resolve('styles/editor.css')});
      await page.addScriptTag({content: bundle.outputFiles[0].text});
      const button = (action: string) => page.locator(`.bf-editor-tools [data-action="${action}"]`);
      const area = page.getByRole('textbox');
      await page.keyboard.press('Tab'); await expect(page.locator('#before')).toBeFocused();
      await page.keyboard.press('Tab'); await expect(button('bold')).toBeFocused();
      await page.keyboard.press('ArrowRight'); await expect(button('italic')).toBeFocused();
      await page.keyboard.press('End'); await expect(button('underline')).toBeFocused();
      await page.keyboard.press('Home'); await expect(button('bold')).toBeFocused();
      await page.keyboard.press('Tab'); await expect(area).toBeFocused();
      await area.evaluate(el => {
        const range = document.createRange(); range.selectNodeContents(el.querySelector('p')!);
        const selection = document.getSelection()!; selection.removeAllRanges(); selection.addRange(range);
      });
      await page.keyboard.press('Shift+Tab'); await expect(button('bold')).toBeFocused();
      await page.keyboard.press('ArrowRight'); await page.keyboard.press('Enter');
      await expect(button('italic')).toBeFocused();
      await expect(area.locator('i, em')).toHaveText('alpha');
      await page.keyboard.press('ArrowRight'); await page.keyboard.press('Enter');
      await expect(button('underline')).toBeFocused();
      await expect(area.locator('u')).toHaveText('alpha');
      await page.evaluate(() => (window as any).configure({dir: 'rtl', toolbar: ['underline', 'bold', 'italic']}));
      await expect(button('underline')).toBeFocused();
      await page.keyboard.press('ArrowLeft'); await expect(button('bold')).toBeFocused();
      await page.keyboard.press('ArrowRight'); await expect(button('underline')).toBeFocused();
      await page.evaluate(() => (window as any).configure({dir: 'rtl', disabled: true, toolbar: ['bold', 'italic']}));
      assert.equal(await page.locator('.bf-editor-tools button[tabindex="0"]').count(), 0);
      await expect(button('bold')).toBeDisabled();
      await page.evaluate(() => (window as any).configure({toolbar: []}));
      await expect(page.locator('.bf-editor-tools')).toBeHidden();
    } finally { await chrome.close(); }
  });
