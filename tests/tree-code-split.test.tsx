import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {browser} from './helpers/reference-browser';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {visibleTree, treeKeyAction, toggleTreeId, type BaftTreeNode} from '../shared/tree-view';
import {codeBlockLabels, copyCode} from '../shared/code-block';
import {splitBounds, splitKeyValue, splitValue} from '../shared/split-pane';
import {BaftTreeView as ReactTree} from '../react/tree-view';
import {BaftCodeBlock as ReactCode} from '../react/code-block';
import {BaftSplitPane as ReactSplit} from '../react/split-pane';
import {BaftTreeView as VueTree} from '../vue/navigation/tree-view';
import {BaftCodeBlock as VueCode} from '../vue/display/code-block';
import {BaftSplitPane as VueSplit} from '../vue/display/split-pane';

const nodes: readonly BaftTreeNode[] = [
  {id: 'root', label: 'Root', children: [{id: 'one', label: 'One'}, {id: 'two', label: 'Two', disabled: true}]},
  {id: 'last', label: 'Last'},
];

test('tree navigation follows visible branches and writing direction', () => {
  const entries = visibleTree(nodes, ['root']);
  assert.deepEqual(entries.map(({node, parentId, level}) => [node.id, parentId, level]),
    [['root', undefined, 1], ['one', 'root', 2], ['two', 'root', 2], ['last', undefined, 1]]);
  assert.deepEqual(visibleTree(nodes, []).map(entry => entry.node.id), ['root', 'last']);
  assert.deepEqual(toggleTreeId(['root'], 'root'), []);
  assert.deepEqual(toggleTreeId([], 'root'), ['root']);
  assert.equal(treeKeyAction(entries, 'root', 'ArrowRight').focus, 'one');
  assert.equal(treeKeyAction(entries, 'root', 'ArrowLeft', true).focus, 'one');
  assert.equal(treeKeyAction(entries, 'one', 'ArrowLeft').focus, 'root');
  assert.equal(treeKeyAction(entries, 'two', 'Enter').select, undefined);
  assert.equal(treeKeyAction(entries, 'one', 'End').focus, 'last');
  assert.equal(treeKeyAction(visibleTree(nodes, []), 'root', 'ArrowRight').toggle, 'root');
  assert.equal(treeKeyAction(entries, 'root', 'Escape').handled, false);
  const disabled = visibleTree([{id: 'locked', label: 'Locked', disabled: true, children: [{id: 'child', label: 'Child'}]}], ['locked']);
  assert.equal(disabled[1].disabled, true);
  assert.equal(treeKeyAction(disabled, 'child', 'Enter').select, undefined);
  assert.equal(treeKeyAction(disabled, 'locked', 'ArrowRight').focus, undefined);
});

test('split pane clamps values and respects keyboard direction and bounds', () => {
  assert.deepEqual(splitBounds(90, 10), {min: 90, max: 90});
  assert.deepEqual(splitBounds(-1, Infinity), {min: 0, max: 80});
  assert.deepEqual(splitBounds(0, 100), {min: 0, max: 100});
  assert.equal(splitValue(NaN, 20, 80), 50);
  assert.equal(splitValue(99, 20, 80), 80);
  assert.equal(splitKeyValue(40, 'ArrowRight', 20, 80, false, false), 42);
  assert.equal(splitKeyValue(40, 'ArrowRight', 20, 80, true, true), 30);
  assert.equal(splitKeyValue(40, 'Home', 20, 80, false, false), 20);
  assert.equal(splitKeyValue(40, 'End', 20, 80, false, false), 80);
  assert.equal(splitKeyValue(40, 'Tab', 20, 80, false, false), undefined);
});

test('split pane exposes a usable resize target for mouse and touch', {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
  const chrome = await chromium.launch({executablePath: browser});
  try {
    const css = (await Promise.all(['tokens', 'split-pane'].map(name =>
      readFile(new URL(`../styles/${name}.css`, import.meta.url), 'utf8')))).join('\n');
    const markup = renderToStaticMarkup(<ReactSplit value={40} label="Resize" primary="First" secondary="Second"/>);
    for (const touch of [false, true]) {
      const page = await chrome.newPage({hasTouch: touch});
      try {
        await page.setContent(`<html dir="rtl"><style>${css}</style><div style="width:300px;height:100px">${markup}</div></html>`);
        const handle = page.locator('[role=separator]');
        const target = await handle.boundingBox();
        assert.ok(target && target.width >= (touch ? 44 : 24), `${touch ? 'touch' : 'mouse'} target: ${JSON.stringify(target)}`);
        await page.keyboard.press('Tab');
        assert.deepEqual(await handle.evaluate(el => [el.matches(':focus-visible'), getComputedStyle(el).outlineStyle]), [true, 'solid']);
      } finally { await page.close(); }
    }
  } finally { await chrome.close(); }
});

test('code copy reports success and failure without modifying the source', async () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  const source = 'const a = 1;\nconst b = 2;';
  let copied = '';
  try {
    Object.defineProperty(globalThis, 'navigator', {configurable: true, value: {clipboard: {writeText: async (text: string) => {copied = text;}}}});
    assert.equal(await copyCode(source), true);
    assert.equal(copied, source);
    Object.defineProperty(globalThis, 'navigator', {configurable: true, value: {clipboard: {writeText: async () => {throw Error('denied');}}}});
    assert.equal(await copyCode(source), false);
    assert.equal(codeBlockLabels('en').copy, 'Copy code');
    assert.equal(codeBlockLabels('fa').copy, 'کپی کد');
  } finally {
    if (original) Object.defineProperty(globalThis, 'navigator', original);
    else Reflect.deleteProperty(globalThis, 'navigator');
  }
});

test('React and Vue render accessible tree, code and split pane semantics', async () => {
  const react = renderToStaticMarkup(<>
    <ReactTree label="Files" nodes={nodes} selectedId="one" expandedIds={['root']}/>
    <ReactCode code={'a\nb'} locale="en"/>
    <ReactSplit value={40} label="Resize" primary="First" secondary="Second"/>
  </>);
  const vue = await renderToString(createSSRApp({render: () => h('div', [
    h(VueTree, {label: 'Files', nodes, selectedId: 'one', expandedIds: ['root']}),
    h(VueCode, {code: 'a\nb', locale: 'en'}),
    h(VueSplit, {modelValue: 40, label: 'Resize'}, {primary: () => 'First', secondary: () => 'Second'}),
  ])}));
  for (const html of [react, vue]) {
    assert.match(html, /role="tree"/);
    assert.match(html, /aria-expanded="true"/);
    assert.match(html, /aria-selected="true"/);
    assert.match(html, /aria-disabled="true"/);
    assert.match(html, /aria-label="Code"/);
    assert.match(html, /role="status"/);
    assert.match(html, /role="separator"/);
    assert.match(html, /aria-valuenow="40"/);
    assert.match(html, /First/);
    assert.match(html, /Second/);
  }
});

test('disabled tree branches expose disabled descendants in React and Vue', async () => {
  const locked: readonly BaftTreeNode[] = [{id: 'locked', label: 'Locked', disabled: true, children: [{id: 'child', label: 'Child'}]}];
  const react = renderToStaticMarkup(<ReactTree label="Files" nodes={locked} expandedIds={['locked']}/>);
  const vue = await renderToString(createSSRApp({render: () => h(VueTree, {label: 'Files', nodes: locked, expandedIds: ['locked']})}));
  for (const html of [react, vue]) {
    assert.match(html, /data-tree-id="child"[^>]*aria-disabled="true"/);
  }
});
