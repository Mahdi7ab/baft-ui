import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {browser, pressReferenceKey, withChromiumBrowser} from './helpers/reference-browser';

const stylesheet = (name: string) => readFileSync(new URL(`../styles/${name}.css`, import.meta.url), 'utf8');

test('the shared component stylesheet includes the accessibility utilities', () => {
  assert.match(stylesheet('components'), /@import\s+['"]\.\/accessibility\.css['"]/);
});

test('Baft controls receive a fallback keyboard outline without overriding component focus styles',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withChromiumBrowser(async ({send, evaluate}) => {
    const fixture = `<style>${stylesheet('tokens')}\n${stylesheet('accessibility')}
      .bf-special:focus-visible { outline: 4px solid currentColor; }</style>
      <div class="bf-fixture"><button id="fallback">First</button><button class="bf-special" id="special">Second</button></div>`;
    await evaluate(`document.body.innerHTML = ${JSON.stringify(fixture)}`);
    await pressReferenceKey(send, 'Tab');
    assert.deepEqual(await evaluate(`(() => { const el = document.activeElement, s = getComputedStyle(el);
      return [el.id, s.outlineStyle, s.outlineWidth, s.scrollMarginBlockStart]; })()`), ['fallback', 'solid', '2px', '8px']);
    await pressReferenceKey(send, 'Tab');
    assert.deepEqual(await evaluate(`(() => { const el = document.activeElement, s = getComputedStyle(el);
      return [el.id, s.outlineStyle, s.outlineWidth]; })()`), ['special', 'solid', '4px']);
    await send('Emulation.setEmulatedMedia', {features: [{name: 'forced-colors', value: 'active'}]});
    await pressReferenceKey(send, 'Tab', {shift: true});
    assert.equal(await evaluate(`matchMedia('(forced-colors: active)').matches && getComputedStyle(document.activeElement).outlineStyle === 'solid'`), true);
  }));

for (const [dir, theme] of [['ltr', 'light'], ['rtl', 'dark']]) {
  test(`accessibility utilities preserve names and keyboard navigation (${dir}, ${theme})`,
    {skip: !browser && 'Set CHROME_BIN to run'}, () => withChromiumBrowser(async ({send, evaluate}) => {
      const fixture = `<style>${stylesheet('tokens')}\n${stylesheet('accessibility')}</style>
        <section dir="${dir}" data-theme="${theme}">
          <a id="skip" class="bf-skip-link" href="#content">Skip to main content</a>
          <button><span id="label" class="bf-visually-hidden">Open settings</span></button>
          <main id="content" tabindex="-1">Content</main>
        </section>`;
      await evaluate(`document.body.innerHTML = ${JSON.stringify(fixture)}`);
      const clipped = (id: string) => evaluate(`(() => {
        const el = document.getElementById('${id}');
        const {width, height} = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        return width <= 1 && height <= 1 && style.position === 'absolute' && style.clipPath === 'inset(50%)';
      })()`);
      assert.equal(await clipped('label'), true);
      assert.equal(await clipped('skip'), true);
      const {nodes} = await send('Accessibility.getFullAXTree');
      for (const [role, name] of [['button', 'Open settings'], ['link', 'Skip to main content']]) {
        assert.ok(nodes.some((n: {ignored: boolean; role?: {value: string}; name?: {value: string}}) =>
          !n.ignored && n.role?.value === role && n.name?.value === name), `Expected accessible ${role}: ${name}`);
      }

      await pressReferenceKey(send, 'Tab');
      assert.equal(await evaluate('document.activeElement.id'), 'skip');
      const shown = await evaluate(`(() => {
        const el = document.activeElement, style = getComputedStyle(el);
        const {left, right, top, width, height} = el.getBoundingClientRect();
        return {left, endGap: innerWidth - right, top, width, height,
          hit: document.elementFromPoint(left + width / 2, top + height / 2) === el,
          ring: style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0};
      })()`);
      assert.ok(shown.hit && shown.ring && shown.width > 1 && shown.height > 1);
      assert.ok(shown.top > 0 && shown.left > 0 && shown.endGap > 0);
      assert.ok(dir === 'ltr' ? shown.left < shown.endGap : shown.endGap < shown.left);

      await pressReferenceKey(send, 'Enter');
      assert.equal(await evaluate('document.activeElement.id'), 'content');
      assert.equal(await clipped('skip'), true);
    }));
}
