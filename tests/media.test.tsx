import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftEmptyState, BaftImageGallery} from '../react/media';
import {BaftEmptyState as VueEmpty, BaftImageGallery as VueGallery} from '../vue/media';
import {carouselLabels, carouselMove, carouselKey} from '../shared/carousel';
import {emptyHeadingLevel} from '../shared/empty-state';

test('empty states use semantic headings and native actions in both renderers', async () => {
  const props = {title: 'No orders', description: 'Create one to begin.', headingLevel: 4,
    primary: {label: 'Create'}, secondary: {label: 'Help', href: '#help'}};
  const react = renderToStaticMarkup(<BaftEmptyState {...props}/>);
  const vue = await renderToString(createSSRApp(() => h(VueEmpty, props)));
  for (const html of [react, vue]) {
    assert.match(html, /<h4[^>]*>No orders<\/h4>/);
    assert.match(html, /<button[^>]*>Create<\/button>/);
    assert.match(html, /<a[^>]*href="#help"[^>]*>Help<\/a>/);
    assert.match(html, /aria-hidden="true"/);
  }
  assert.equal(emptyHeadingLevel(99), 3);
  assert.doesNotMatch(renderToStaticMarkup(<BaftEmptyState title="Empty" showIcon={false}/>), /<svg|<button/);
});

test('galleries render an accessible initial image and handle empty collections', async () => {
  const images = [{id: 'a', src: '/a.png', alt: 'A box', caption: 'Package'}, {id: 'b', src: '/b.png', alt: 'A van'}];
  const react = renderToStaticMarkup(<BaftImageGallery label="Photos" images={images} locale="en"/>);
  const vue = await renderToString(createSSRApp(() => h(VueGallery, {label: 'Photos', images, locale: 'en'})));
  for (const html of [react, vue]) {
    assert.match(html, /aria-label="Open full-size image · Image 1 of 2 · A box"/);
    assert.match(html, /<figcaption>Package<\/figcaption>/);
    assert.match(html, /aria-current="true"/);
    assert.doesNotMatch(html, /<dialog[^>]*open/);
  }
  assert.match(renderToStaticMarkup(<BaftImageGallery label="Photos" images={[]} locale="en"/>), /No images available/);
  assert.equal(carouselLabels('en-US').failed, 'Image could not be loaded');
  assert.equal(carouselKey('ArrowLeft', true), 'next');
  assert.equal(carouselMove(1, 2, 'next'), 1);
});
