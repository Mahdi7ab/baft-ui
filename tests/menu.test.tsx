import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftMenu, baftMenuIcons} from '../react';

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
  assert.ok(markup.includes('<details class="bf-menu-group" open=""><summary class="bf-menu-summary"><span class="bf-menu-label">Guides</span>'));
  assert.ok(markup.includes('<details class="bf-menu-group"><summary class="bf-menu-summary"><span class="bf-menu-label">Other</span>'));
  assert.ok(markup.includes('<span class="bf-menu-badge">۲</span>'));
  assert.doesNotMatch(markup, /role="menu(?:bar|item)?"/);
});

test('BaftMenu keeps names and decorative icons in compact mode and hides closed navigation', () => {
  const links = [{href: '/docs', label: 'Docs', icon: baftMenuIcons.book}, {href: '/other', label: 'Other'}];
  const icons = renderToStaticMarkup(<BaftMenu label="Main" mode="icons" links={links} currentHref="/docs" />);
  assert.match(icons, /<nav [^>]*data-mode="icons">/);
  assert.match(icons, /aria-current="page"[^>]*title="Docs"><span class="bf-menu-label">Docs<\/span>/);
  assert.match(icons, /<svg[^>]*aria-hidden="true" focusable="false">/);
  assert.ok(icons.includes('d="' + baftMenuIcons.book + '"'));
  assert.match(icons, /title="Other"[^>]*><span[^>]*>Other<\/span><svg[^>]*data-fallback="true"/);
  const closed = renderToStaticMarkup(<BaftMenu label="Main" mode="closed" links={links} />);
  assert.match(closed, /<nav [^>]*data-mode="closed" hidden="">/);
});
