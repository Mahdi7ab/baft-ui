import {test as base} from '@playwright/test';
import {assertPagesRevision} from './pages-revision';
import {startPagesServer} from './pages-server';

export const test = base.extend<{
  docsUrl: (component: string) => string;
}, {pagesBase: string}>({
  pagesBase: [async ({}, use) => {
    const pages = await startPagesServer();
    try {
      if (process.env.BAFT_REQUIRE_PAGES_REVISION === '1') await assertPagesRevision(pages.base);
      await use(pages.base);
    } finally {
      await pages.close();
    }
  }, {scope: 'worker'}],
  docsUrl: async ({pagesBase}, use) => {
    await use(component => `${pagesBase}?lang=fa#/docs/components/${component}`);
  },
});

export {expect} from '@playwright/test';
