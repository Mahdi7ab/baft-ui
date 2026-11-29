import test from 'node:test';
import assert from 'node:assert/strict';
import {activePageHref, groups, pageHref, pages, routeFromHash, routeTitle} from '../examples/routes';
import {componentCatalog, componentCategories} from '../examples/component-catalog';

test('menu links resolve to distinct screens without leaving the static site', () => {
  const links = groups.flatMap(group => group.links);
  assert.equal(new Set(links.map(link => link.href)).size, Object.keys(pages).length);
  for (const {href, label} of links) {
    const route = routeFromHash(href);
    assert.equal(activePageHref(route), href);
    assert.equal(route.page === 'home' ? 'خانه' : routeTitle(route), label);
  }
});

test('home is the default and all six old fragments still resolve', () => {
  for (const hash of ['', '#', '#/']) assert.deepEqual(routeFromHash(hash), {page: 'home'});
  assert.equal(pageHref('home'), '#/');
  assert.deepEqual(routeFromHash('#/overview'), routeFromHash('#/demo'));
  assert.equal(activePageHref(routeFromHash('#/overview')), '#/demo');
  for (const page of ['orders', 'dispatch', 'settings', 'editor', 'gallery']) {
    assert.deepEqual(routeFromHash(`#/${page}`), {page});
  }
});

test('docs deep links resolve only real catalog categories and stable component IDs', () => {
  for (const [category, title] of Object.entries(componentCategories)) {
    const route = routeFromHash(`#/docs/categories/${category}`);
    assert.deepEqual(route, {page: 'doc-category', category});
    assert.equal(routeTitle(route), title);
  }
  for (const component of componentCatalog) {
    const route = routeFromHash(`#/docs/components/${component.id}`);
    assert.deepEqual(route, {page: 'doc-component', component});
    assert.equal(routeTitle(route), component.nameFa);
  }
  for (const href of ['#missing', '#/constructor', '#/missing', '#/docs/categories/__proto__',
    '#/docs/components/', '#/docs/components/BaftDataGrid', '#/docs/components/%', '#/docs/components/button/extra']) {
    assert.deepEqual(routeFromHash(href), {page: 'not-found'}, href);
  }
});
