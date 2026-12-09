import {expect, test} from '../helpers/pages-fixture';

const views = [
  ['Home', 'Release plan'], ['My Drive', 'Design library'], ['Computers', 'Studio laptop backup'],
  ['Shared with me', 'Launch checklist'], ['Recent', 'Workshop budget'], ['Starred', 'Release plan'],
  ['Spam', 'Unsolicited invitation'], ['Trash', 'Previous draft'], ['Storage', 'Press kit archive'],
] as const;

test('Drive launcher opens nine populated views and deep links survive reload', async ({page, pagesBase}) => {
  await page.goto(`${pagesBase}?lang=en#/demo`);
  await page.getByRole('button', {name:'Baft apps'}).click();
  await page.getByRole('navigation', {name:'Baft apps'}).getByRole('link', {name:'Drive'}).click();
  const menu = page.getByRole('navigation', {name:'Drive navigation'});
  for (const [view, file] of views) {
    const link = menu.getByRole('link', {name:view, exact:true});
    await link.click();
    await expect(link).toHaveAttribute('aria-current','page');
    await expect(page.getByRole('heading', {name:view,level:1})).toBeVisible();
    await expect(page.getByRole('table', {name:view})).toContainText(file);
  }
  await page.reload();
  await expect(page.getByRole('meter')).toBeVisible();
  await expect(page.getByRole('table', {name:'Storage'})).toContainText('Press kit archive');
});

test('Drive shares temporary state between views and resets sample changes', async ({page, pagesBase}) => {
  await page.goto(`${pagesBase}?lang=en#/drive/my-drive`);
  const menu = page.getByRole('navigation', {name:'Drive navigation'});
  const detail = (name: string) => page.getByRole('button', {name:`Details for ${name}`, exact:true});
  await page.getByRole('button', {name:'New folder'}).click();
  await page.getByRole('textbox', {name:'Folder name'}).fill('Test folder');
  await page.getByRole('button', {name:'Create folder'}).click();
  await detail('Test folder').click();
  await page.getByRole('button', {name:'Add star'}).click();
  await menu.getByRole('link', {name:'Starred', exact:true}).click();
  await detail('Test folder').click();
  await page.getByRole('button', {name:'Move to Trash'}).click();
  await menu.getByRole('link', {name:'Trash', exact:true}).click();
  await detail('Test folder').click();
  await page.getByRole('button', {name:'Restore', exact:true}).click();
  await menu.getByRole('link', {name:'My Drive', exact:true}).click();
  await page.getByRole('button', {name:'Grid', exact:true}).click();
  await expect(page.getByRole('table')).toHaveCount(0);
  await expect(detail('Test folder')).toBeVisible();
  await page.getByRole('searchbox', {name:'Search in Drive'}).fill('workshop');
  await expect(detail('Workshop budget')).toBeVisible();
  await expect(detail('Test folder')).toHaveCount(0);
  await page.getByRole('button', {name:'Reset demo'}).click();
  await expect(detail('Test folder')).toHaveCount(0);
  await expect(page.getByRole('searchbox', {name:'Search in Drive'})).toHaveValue('');
  await expect(page.getByRole('table', {name:'My Drive'})).toContainText('Release plan');
});

test('Drive list and cards stay usable on mobile in Persian', async ({page, pagesBase}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto(`${pagesBase}?lang=fa#/drive/my-drive`);
  const table = page.getByRole('table', {name:'درایو من'});
  await expect(table).toHaveCSS('direction','rtl');
  await page.getByRole('button', {name:'شبکه', exact:true}).click();
  await expect(page.getByRole('button', {name:'جزئیات بودجهٔ کارگاه'})).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
