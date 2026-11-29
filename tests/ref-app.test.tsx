import test from 'node:test';
import assert from 'node:assert/strict';
import {activePageHref, dispatchHref, ordersHref, pageHref, routeFromHash, routeTitle, sectionHref, sidebarForRoute, siteLinks} from '../examples/routes';
import {baftMenuIcons} from '../react/navigation/menu';
import {componentCatalog, componentCategories} from '../examples/component-catalog';
import {actionRequiredStatus, orderStatuses, type OrderStatus} from '../examples/demo-data';

test('the site header links to the three main destinations', () => {
  assert.deepEqual(siteLinks.map(({href}) => routeFromHash(href).page), ['home', 'demo', 'docs']);
  assert.deepEqual(siteLinks.map(link => link.icon), [baftMenuIcons.home, baftMenuIcons.dashboard, baftMenuIcons.book]);
});

test('only nested routes highlight a header section in addition to the exact sidebar page', () => {
  for (const href of ['#/docs/categories/forms', '#/docs/components/button', '#/docs/icons', '#/gallery']) {
    assert.equal(sectionHref(routeFromHash(href)), '#/docs');
  }
  for (const href of ['#/orders?status=shipped', '#/dispatch', '#/editor']) {
    assert.equal(sectionHref(routeFromHash(href)), '#/demo');
  }
  for (const href of ['#/', '#/demo', '#/docs', '#/settings', '#/missing']) {
    assert.equal(sectionHref(routeFromHash(href)), undefined);
  }
});

test('the demo and docs sidebars stay within their own destinations', () => {
  const demo = sidebarForRoute(routeFromHash('#/demo'));
  const docs = sidebarForRoute(routeFromHash('#/docs'));
  assert.ok(demo && docs);
  const demoLinks = demo.groups.flatMap(group => group.links);
  assert.deepEqual(demoLinks.map(({href}) => routeFromHash(href).page), ['demo', 'orders', 'dispatch', 'editor']);
  assert.equal(new Set(demoLinks.map(link => link.icon)).size, 4);
  assert.ok(demoLinks.every(link => link.icon));
  for (const {href, label} of demoLinks) {
    const route = routeFromHash(href);
    assert.equal(activePageHref(route), href);
    assert.equal(routeTitle(route), route.page === 'demo' ? 'میز عملیات سفارش' : label);
    assert.equal(sidebarForRoute(route), demo);
  }
  assert.equal(sidebarForRoute(routeFromHash('#/gallery')), docs);
  assert.equal(sidebarForRoute(routeFromHash('#/settings')), undefined);
});

test('docs navigation derives category counts and sibling permalinks from the catalog', () => {
  const docs = sidebarForRoute(routeFromHash('#/docs'));
  assert.ok(docs);
  assert.equal(docs.groups.length, 2);
  const [directory, resources] = docs.groups;
  const icons = routeFromHash('#/docs/icons');
  assert.deepEqual(icons, {page: 'docs/icons'});
  assert.equal(activePageHref(icons), '#/docs/icons');
  assert.equal(sidebarForRoute(icons), docs);
  assert.deepEqual(resources.links, [{href: '#/docs/icons', label: routeTitle(icons), icon: baftMenuIcons.shapes}]);
  assert.equal(new Set(directory.links.map(link => link.icon)).size, directory.links.length);
  assert.ok(directory.links.every(link => link.icon));
  assert.deepEqual(directory.links.map(({href, label, badge}) => ({href, label, badge})), Object.entries(componentCategories).map(([category, label]) => ({
    href: `#/docs/categories/${category}`,
    label,
    badge: componentCatalog.filter(component => component.category === category).length.toLocaleString('fa'),
  })));
  for (const [category, label] of Object.entries(componentCategories)) {
    const members = componentCatalog.filter(component => component.category === category);
    const route = routeFromHash(`#/docs/categories/${category}`);
    const sidebar = sidebarForRoute(route);
    assert.ok(sidebar);
    assert.equal(activePageHref(route), `#/docs/categories/${category}`);
    const [categories, siblings, references] = sidebar.groups;
    assert.equal(categories, directory);
    assert.equal(references, resources);
    assert.equal(siblings.label, label);
    assert.ok(siblings.icon && siblings.links.every(link => link.icon));
    assert.deepEqual(siblings.links.map(({href, label}) => ({href, label})), members.map(component => ({
      href: `#/docs/components/${component.id}`, label: component.nameFa,
    })));
    for (const component of members) {
      assert.equal(sidebarForRoute(routeFromHash(`#/docs/components/${component.id}`)), sidebar);
    }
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

test('order status deep links restore known filters without changing the sidebar location', () => {
  const unfiltered = routeFromHash('#/orders');
  assert.equal(ordersHref(), '#/orders');
  assert.equal(ordersHref(actionRequiredStatus), '#/orders?status=needs-scheduling');
  for (const status of Object.keys(orderStatuses) as OrderStatus[]) {
    const route = routeFromHash(ordersHref(status));
    assert.deepEqual(route, {page: 'orders', status});
    assert.equal(activePageHref(route), '#/orders');
    assert.equal(sidebarForRoute(route), sidebarForRoute(unfiltered));
  }
  for (const query of ['status=missing', 'status=__proto__', 'status=', 'other=shipped']) {
    assert.deepEqual(routeFromHash(`#/orders?${query}`), unfiltered);
  }
});

test('dispatch links bind a single order without changing the navigation location', () => {
  const dispatch = routeFromHash('#/dispatch');
  for (const orderId of ['۱۰۲۴', 'unknown', '120 & 5']) {
    const route = routeFromHash(dispatchHref(orderId));
    assert.deepEqual(route, {page: 'dispatch', orderId});
    assert.equal(activePageHref(route), '#/dispatch');
    assert.equal(sidebarForRoute(route), sidebarForRoute(dispatch));
  }
  assert.deepEqual(routeFromHash('#/dispatch?other=value'), dispatch);
  assert.deepEqual(routeFromHash('#/dispatch?order='), {page: 'dispatch', orderId: ''});
  assert.deepEqual(routeFromHash('#/dispatch?order=first&order=second'), {page: 'dispatch', orderId: ''});
});

test('the framework quick starts have distinct titles and permalinks inside the site shell', () => {
  for (const [framework, title] of [['react', 'شروع کار با React'], ['angular', 'شروع کار با Angular'], ['vue', 'شروع کار با Vue']] as const) {
    const page = `get-started/${framework}` as const;
    const href = pageHref(page);
    assert.equal(href, `#/${page}`);
    const route = routeFromHash(href);
    assert.equal(route.page, page);
    assert.equal(routeTitle(route), title);
    assert.equal(activePageHref(route), href);
    assert.equal(sidebarForRoute(route), undefined);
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
    assert.equal(activePageHref(route), `#/docs/components/${component.id}`);
  }
  for (const href of ['#missing', '#/constructor', '#/missing', '#/docs/categories/__proto__',
    '#/docs/components/', '#/docs/components/BaftDataGrid', '#/docs/components/%', '#/docs/components/button/extra']) {
    assert.deepEqual(routeFromHash(href), {page: 'not-found'}, href);
  }
});
