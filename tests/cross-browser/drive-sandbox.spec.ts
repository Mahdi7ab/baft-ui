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


test('folders support keyboard, deep links, nested creation, and browser history', async ({page, pagesBase}) => {
  await page.goto(`${pagesBase}?lang=en#/drive/my-drive`);
  const design = page.getByRole('link', {name:'Design library'});
  await design.focus();
  await design.press('Enter');
  await expect(page).toHaveURL(/my-drive\/design$/);
  await expect(page.getByRole('navigation', {name:'Folder path'})).toContainText('Design library');
  await page.reload();
  await expect(page.getByRole('button', {name:'Design tokens', exact:true})).toBeVisible();
  await page.getByRole('button', {name:'New folder'}).click();
  await page.getByRole('textbox', {name:'Folder name'}).fill('Nested folder');
  await page.getByRole('button', {name:'Create folder'}).click();
  await page.getByRole('link', {name:'Nested folder'}).click();
  await expect(page.getByText('No sample files in this view.')).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('link', {name:'Nested folder'})).toBeVisible();
  await page.goForward();
  await expect(page.getByRole('navigation', {name:'Folder path'})).toContainText('Nested folder');
  await page.getByRole('button', {name:'Reset demo'}).click();
  await expect(page.getByText('This sample folder is unavailable.', {exact:false})).toBeVisible();
});

test('computer contents appear in cross-location search and update Recent, not Home', async ({page, pagesBase}) => {
  await page.goto(`${pagesBase}?lang=en#/drive/computers`);
  await page.getByRole('link', {name:'Studio laptop backup'}).click();
  await expect(page).toHaveURL(/computers\/backup$/);
  await expect(page.getByRole('button', {name:'Press kit archive', exact:true})).toBeVisible();
  const menu = page.getByRole('navigation', {name:'Drive navigation'});
  await menu.getByRole('link', {name:'Home', exact:true}).click();
  const search = page.getByRole('searchbox', {name:'Search in Drive'});
  await search.fill('press kit');
  await expect(page.getByRole('heading', {name:'Search results'})).toBeVisible();
  await page.getByRole('button', {name:'Press kit archive', exact:true}).click();
  await expect(page.getByRole('heading', {name:'Sample preview'})).toBeVisible();
  await search.fill('');
  await expect(page.getByRole('button', {name:'Press kit archive', exact:true})).toHaveCount(0);
  await menu.getByRole('link', {name:'Recent', exact:true}).click();
  const recent = page.getByRole('table', {name:'Recent'});
  await expect(recent.getByRole('row').nth(1)).toContainText('Press kit archive');
  await expect(recent.getByRole('columnheader', {name:'Last opened'})).toBeVisible();
});

test('Spam and Trash actions affect discoverability and Storage only releases deleted bytes', async ({page, pagesBase}) => {
  await page.goto(`${pagesBase}?lang=en#/drive/storage`);
  const menu = page.getByRole('navigation', {name:'Drive navigation'});
  const meter = page.getByRole('meter');
  const baseline = Number(await meter.getAttribute('value'));
  const detail = (name: string) => page.getByRole('button', {name: 'Details for ' + name, exact:true});
  await expect(page.getByRole('table', {name:'Storage'}).getByRole('row').nth(1)).toContainText('Press kit archive');
  await menu.getByRole('link', {name:'Shared with me'}).click();
  await detail('Workshop notes').click();
  await page.getByRole('button', {name:'Report spam'}).click();
  await expect(detail('Workshop notes')).toHaveCount(0);
  await menu.getByRole('link', {name:'Spam', exact:true}).click();
  await detail('Workshop notes').click();
  await page.getByRole('button', {name:'Not spam'}).click();
  await expect(detail('Workshop notes')).toHaveCount(0);
  await menu.getByRole('link', {name:'Storage', exact:true}).click();
  await expect(meter).toHaveAttribute('value', String(baseline));
  await menu.getByRole('link', {name:'Trash', exact:true}).click();
  await detail('Previous draft').click();
  await page.getByRole('button', {name:'Delete forever'}).click();
  await expect(detail('Previous draft')).toBeVisible();
  await page.getByRole('button', {name:'Confirm deletion'}).click();
  await expect(page.getByText('No sample files in this view.')).toBeVisible();
  await menu.getByRole('link', {name:'Storage', exact:true}).click();
  await expect(meter).toHaveAttribute('value', String(baseline - 390));
});
