import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {browser, pressReferenceKey, withChromiumBrowser} from './helpers/reference-browser';

const stylesheet = (name: string) => readFileSync(new URL(`../styles/${name}.css`, import.meta.url), 'utf8');

test('the shared component stylesheet includes the accessibility utilities', () => {
  assert.match(stylesheet('components'), /@import\s+['"]\.\/accessibility\.css['"]/);
});

test('labeled actions have larger touch targets without changing fine-pointer sizes',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withChromiumBrowser(async ({send, evaluate}) => {
    const fixture = `<style>${stylesheet('tokens')}\n${stylesheet('accessibility')}
      button { width: 24px; height: 24px; padding: 0; box-sizing: border-box; }</style>
      <div class="bf-fixture"><button aria-label="Close">×</button></div>
      <div class="ui-data-grid"><button aria-label="Sort">↑</button></div>`;
    await evaluate(`document.body.innerHTML = ${JSON.stringify(fixture)}`);
    const sizes = () => evaluate(`Array.from(document.querySelectorAll('button'), el => {
      const r=el.getBoundingClientRect(); return [r.width,r.height]; })`);
    assert.deepEqual(await sizes(), [[24, 24], [24, 24]]);
    await send('Emulation.setTouchEmulationEnabled', {enabled: true, maxTouchPoints: 1});
    assert.equal(await evaluate(`matchMedia('(pointer: coarse)').matches`), true);
    assert.deepEqual(await sizes(), [[44, 44], [44, 44]]);
  }));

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

test('high contrast widens focus rings on controls and their visual wrappers',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withChromiumBrowser(async ({send, evaluate}) => {
    const fixture = `<style>${['tokens', 'tree-view', 'editor', 'fields', 'accessibility'].map(stylesheet).join('\n')}</style>
      <div class="bf-tree"><div role="treeitem" tabindex="0"><div class="bf-tree-row">Project</div></div></div>
      <div class="bf-editor-shell"><button>Editor tool</button></div>
      <div class="bf-file-picker"><input type="file"></div>
      <div style="--ui-focus-width: 4px"><button class="bf-focus-ring">Custom</button></div>`;
    await evaluate(`document.body.innerHTML = ${JSON.stringify(fixture)}`);
    await send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-contrast', value: 'more'}]});
    assert.equal(await evaluate(`matchMedia('(prefers-contrast: more)').matches`), true);
    for (const selector of ['.bf-tree-row', '.bf-editor-shell', '.bf-file-picker']) {
      await pressReferenceKey(send, 'Tab');
      assert.equal(await evaluate(`getComputedStyle(document.querySelector(${JSON.stringify(selector)})).outlineWidth`), '3px', selector);
    }
    await pressReferenceKey(send, 'Tab');
    assert.equal(await evaluate('getComputedStyle(document.activeElement).outlineWidth'), '4px');
  }));

test('timeline markers and notification stacks remain usable in forced colors and reduced motion',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withChromiumBrowser(async ({send, evaluate}) => {
    const fixture = `<style>.bf-code-content { scroll-behavior: smooth; }
      ${['tokens', 'record-views', 'feedback', 'accessibility'].map(stylesheet).join('\n').replace(/^@import.*$/gm, '')}</style>
      <ol class="bf-timeline-events"><li class="bf-timeline-event">First</li><li class="bf-timeline-event">Second</li></ol>
      <div class="bf-notice-outlet" style="inline-size:180px;max-block-size:120px">
        <div class="bf-notice" data-variant="warning"><div>Long notification text</div><button>Dismiss</button></div>
        <div class="bf-notice" data-variant="error"><div>Another notification</div><button>Dismiss</button></div>
      </div><pre class="bf-code-content">Code</pre>`;
    await evaluate(`document.body.innerHTML = ${JSON.stringify(fixture)}`);
    await send('Emulation.setEmulatedMedia', {features: [{name: 'forced-colors', value: 'active'},
      {name: 'prefers-reduced-motion', value: 'reduce'}]});
    const result = await evaluate(`(() => {
      const marker = getComputedStyle(document.querySelector('.bf-timeline-event'), '::before');
      const outlet = document.querySelector('.bf-notice-outlet'), notice = outlet.querySelector('.bf-notice');
      return {marker: [marker.borderTopStyle, marker.borderTopWidth],
        warning: getComputedStyle(notice).borderInlineStartStyle,
        error: getComputedStyle(outlet.lastElementChild).borderInlineStartStyle,
        pointer: getComputedStyle(outlet).pointerEvents, padding: getComputedStyle(outlet).scrollPaddingBlockStart,
        wraps: getComputedStyle(notice).flexWrap, overflow: notice.scrollWidth > notice.clientWidth + 1,
        scroll: getComputedStyle(document.querySelector('.bf-code-content')).scrollBehavior};
    })()`);
    assert.deepEqual(result.marker, ['solid', '2px']);
    assert.equal(result.warning, 'dashed'); assert.equal(result.error, 'double');
    assert.equal(result.pointer, 'auto'); assert.notEqual(result.padding, 'auto');
    assert.equal(result.wraps, 'wrap'); assert.equal(result.overflow, false); assert.equal(result.scroll, 'auto');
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
