import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {browser, withChromiumBrowser} from './helpers/reference-browser';

const tokens = readFileSync(new URL('../styles/tokens.css', import.meta.url), 'utf8');

test('native controls inherit the nearest explicit theme without changing the host scheme',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withChromiumBrowser(async ({evaluate}) => {
    const fixture = `<style>${tokens}</style>
      <input id="outside">
      <section data-theme="dark">
        <select id="dark"></select>
        <div data-theme="light"><input type="date" id="light"></div>
      </section>
      <section class="dark" data-theme="light"><textarea id="legacy"></textarea></section>`;
    await evaluate(`document.body.innerHTML = ${JSON.stringify(fixture)}`);
    const scheme = (selector: string) => evaluate(`getComputedStyle(document.querySelector(${JSON.stringify(selector)})).colorScheme`);
    assert.equal(await scheme('html'), 'normal');
    assert.equal(await scheme('#outside'), 'normal');
    assert.equal(await scheme('#dark'), 'dark');
    assert.equal(await scheme('#light'), 'light');
    // The existing token cascade gives .dark precedence on the same element.
    assert.equal(await scheme('#legacy'), 'dark');

    await evaluate(`document.documentElement.classList.add('dark')`);
    assert.equal(await scheme('#outside'), 'dark');
    assert.equal(await scheme('#light'), 'light');
    await evaluate(`document.documentElement.classList.remove('dark')`);
    assert.equal(await scheme('#outside'), 'normal');
  }));
