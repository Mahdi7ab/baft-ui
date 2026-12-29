import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftBreadcrumb} from '../react/presentation/navigation';
import {browser, withChromiumBrowser} from './helpers/reference-browser';

test('Breadcrumb links have usable targets and long labels wrap in both directions',
  {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
    const markup = renderToStaticMarkup(<BaftBreadcrumb label="Path" items={[
      {label: 'Warehouse', link: '#warehouse'},
      {label: 'VeryLongUnbrokenBreadcrumbLabelForNarrowScreens', link: '#orders'},
      {label: 'Current page'},
    ]} />);
    const css = (await Promise.all(['styles/tokens.css', 'styles/presentation.css'].map(path => readFile(path, 'utf8')))).join('\n');
    await withChromiumBrowser(async ({evaluate}) => {
      await evaluate(`document.head.appendChild(Object.assign(document.createElement('style'), {textContent:${JSON.stringify(css)}}));
        document.body.innerHTML = ${JSON.stringify(['ltr', 'rtl'].map(dir => `<div dir="${dir}" style="width:180px">${markup}</div>`).join(''))}; void 0`);
      const layouts = await evaluate(`Array.from(document.querySelectorAll('body > div'), host => ({
        width: host.clientWidth, contentWidth: host.scrollWidth,
        links: Array.from(host.querySelectorAll('a'), link => {
          const box = link.getBoundingClientRect(); return [box.width, box.height];
        }), current: host.querySelector('[aria-current=page]').tagName
      }))`);
      for (const layout of layouts) {
        assert.ok(layout.contentWidth <= layout.width + 1, 'long labels stay within the host');
        assert.equal(layout.current, 'SPAN');
        for (const [width, height] of layout.links) {
          assert.ok(width >= 24 && height >= 40, `link target: ${width} × ${height}`);
        }
      }
    });
  });
