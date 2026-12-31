import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftChart} from '../react';
import {BaftChart as VueChart} from '../vue/display';

test('charts identify their formatting language to assistive technology', async () => {
  const data = {label: 'Orders', categories: ['Jan'], series: [{label: 'Orders', values: [1]}]};
  for (const locale of ['fa', 'en-GB']) {
    const react = renderToStaticMarkup(<BaftChart {...data} locale={locale}/>);
    const vue = await renderToString(createSSRApp(() => h(VueChart, {...data, locale})));
    for (const html of [react, vue]) assert.ok(html.includes(`lang="${locale}"`));
  }
  assert.match(renderToStaticMarkup(<BaftChart {...data}/>), /lang="fa"/);
});
