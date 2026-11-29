import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftMenu} from '../react';

test('BaftMenu renders native navigation, exact page and parent section without a router', () => {
  const markup = renderToStaticMarkup(<BaftMenu label="Main" orientation="horizontal"
    links={[{href: '/docs', label: 'Docs'}]} sectionHref="/docs" currentHref="/docs/button"
    groups={[
      {label: 'Guides', defaultOpen: false, links: [{href: '/docs/button', label: 'Button', badge: '۲'}]},
      {label: 'Other', defaultOpen: false, links: [{href: '/other', label: 'Other'}]},
    ]} />);
  assert.match(markup, /<nav aria-label="Main"[^>]*data-orientation="horizontal"/);
  assert.ok(markup.includes('<ul class="bf-menu-list"><li><a href="/docs" data-menu-section="true"'));
  assert.ok(markup.includes('href="/docs/button" aria-current="page"'));
  assert.equal(markup.match(/aria-current=/g)?.length, 1);
  assert.ok(markup.includes('<details class="bf-menu-group" open=""><summary class="bf-menu-summary">Guides</summary>'));
  assert.ok(markup.includes('<details class="bf-menu-group"><summary class="bf-menu-summary">Other</summary>'));
  assert.ok(markup.includes('<span class="bf-menu-badge">۲</span>'));
  assert.doesNotMatch(markup, /role="menu(?:bar|item)?"/);
});
