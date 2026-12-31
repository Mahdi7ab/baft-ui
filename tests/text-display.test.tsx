import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {baftRelativeTime, baftTextPreview} from '../shared/text-display';
import {BaftExpandableText, BaftRelativeTime} from '../react/text-display';
import {BaftExpandableText as VueText, BaftRelativeTime as VueTime} from '../vue/text-display';

const now = Date.UTC(2026, 3, 6, 9, 5);
test('relative times use explicit instants, localize and handle invalid input', () => {
  const value = '2026-04-06T12:30:00+03:30';
  const result = baftRelativeTime(value, now, 'en', 'UTC')!;
  assert.equal(result.iso, '2026-04-06T09:00:00.000Z');
  assert.equal(result.relative, '5 minutes ago');
  assert.match(result.absolute, /April 6, 2026/);
  assert.match(result.absolute, /UTC/);
  assert.equal(baftRelativeTime(now + 60_000, now, 'en')?.relative, 'in 1 minute');
  assert.equal(baftRelativeTime(now, now, 'en')?.relative, 'now');
  assert.match(baftRelativeTime(value, now, 'fa')!.relative, /دقیقه/);
  assert.ok(baftRelativeTime(value, now, 'invalid_locale', 'invalid/zone'));
  assert.ok(baftRelativeTime(value, now, 'en', 'invalid/zone'));
  for (const invalid of [null, undefined, NaN, Infinity, new Date(NaN), '2026-02-29T09:00:00Z',
    '2026-04-31T09:00:00Z', '2026-04-06T09:00:00', '2026-04-06', '2026-04-06T24:00:00Z']) {
    assert.equal(baftRelativeTime(invalid, now), undefined, String(invalid));
  }
  assert.equal(baftRelativeTime(value, NaN), undefined);
  assert.ok(baftRelativeTime('2024-02-29T09:00:00Z', now));
});

test('text previews keep complete Unicode words and preserve untruncated whitespace', () => {
  assert.deepEqual(baftTextPreview('  سلام دنیا\nخوبی؟', 2), {preview: '  سلام دنیا…', truncated: true});
  assert.deepEqual(baftTextPreview('👩🏽‍💻 café\n', 2), {preview: '👩🏽‍💻 café\n', truncated: false});
  assert.deepEqual(baftTextPreview('one two', 0), {preview: 'one…', truncated: true});
  assert.deepEqual(baftTextPreview(' \n ', Infinity), {preview: ' \n ', truncated: false});
});

test('React and Vue render semantic time and safe, associated disclosure content on the server', async () => {
  const text = '<script> alert example </script>';
  const react = renderToStaticMarkup(<><BaftRelativeTime value={now - 300_000} now={now} locale="en"/>
    <BaftExpandableText text={text} maxWords={2} locale="en"/>
    <BaftExpandableText text="short" maxWords={2}/><BaftRelativeTime value={null} now={now} locale="en"/></>);
  const vue = await renderToString(createSSRApp({render: () => h('div', [
    h(VueTime, {value: now - 300_000, now, locale: 'en'}), h(VueText, {text, maxWords: 2, locale: 'en'}),
    h(VueText, {text: 'short', maxWords: 2}), h(VueTime, {value: null, now, locale: 'en'}),
  ])}));
  for (const html of [react, vue]) {
    assert.match(html, /<time[^>]*datetime="2026-04-06T09:00:00.000Z"/i);
    assert.match(html, /5 minutes ago/);
    assert.match(html, /bf-visually-hidden/);
    assert.match(html, /Time unavailable/);
    assert.match(html, /&lt;script&gt; alert…/);
    assert.doesNotMatch(html, /<script>/);
    const id = /<div[^>]* id="([^"]+)"[^>]*class="bf-expandable-text__content"|<div[^>]*class="bf-expandable-text__content"[^>]* id="([^"]+)"/.exec(html);
    assert.ok(id);
    assert.ok(html.includes(`aria-controls="${id[1] ?? id[2]}"`));
    assert.equal((html.match(/aria-expanded="false"/g) || []).length, 1);
  }
});
