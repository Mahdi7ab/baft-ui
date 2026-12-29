import {expect, test} from '../helpers/pages-fixture';

async function dismissResult(page: import('@playwright/test').Page, message: string) {
  const dialog = page.getByRole('dialog', {name:'File action completed'});
  await expect(dialog).toContainText(message);
  await dialog.getByRole('button', {name:'Close', exact:true}).click();
  await expect(dialog).toHaveCount(0);
}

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
  const more = (name: string) => page.getByRole('button', {name:`More actions for ${name}`, exact:true});
  await page.getByRole('button', {name:'New folder'}).click();
  await page.getByRole('textbox', {name:'Folder name'}).fill('Test folder');
  await page.getByRole('button', {name:'Create folder'}).click();
  await more('Test folder').click();
  await page.getByRole('menuitem', {name:'Add star'}).click();
  await dismissResult(page, 'Added to Starred.');
  await menu.getByRole('link', {name:'Starred', exact:true}).click();
  await more('Test folder').click();
  await page.getByRole('menuitem', {name:'Move to Trash'}).click();
  await dismissResult(page, 'Moved to Trash.');
  await menu.getByRole('link', {name:'Trash', exact:true}).click();
  await more('Test folder').click();
  await page.getByRole('menuitem', {name:'Restore', exact:true}).click();
  await dismissResult(page, 'Restored.');
  await menu.getByRole('link', {name:'My Drive', exact:true}).click();
  await page.getByRole('button', {name:'Grid', exact:true}).click();
  await expect(page.getByRole('table')).toHaveCount(0);
  await expect(more('Test folder')).toBeVisible();
  await page.getByRole('searchbox', {name:'Search in Drive'}).fill('workshop');
  await expect(more('Workshop budget')).toBeVisible();
  await expect(more('Test folder')).toHaveCount(0);
  await page.getByRole('button', {name:'Reset demo'}).click();
  await expect(more('Test folder')).toHaveCount(0);
  await expect(page.getByRole('searchbox', {name:'Search in Drive'})).toHaveValue('');
  await expect(page.getByRole('table', {name:'My Drive'})).toContainText('Release plan');
});

test('Drive list and cards stay usable on mobile in Persian', async ({page, pagesBase}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto(`${pagesBase}?lang=fa#/drive/my-drive`);
  const table = page.getByRole('table', {name:'درایو من'});
  await expect(table).toHaveCSS('direction','rtl');
  await page.getByRole('button', {name:'شبکه', exact:true}).click();
  await expect(page.getByRole('button', {name:'عملیات بیشتر برای بودجهٔ کارگاه'})).toBeVisible();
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
  await expect(page).toHaveURL(/#\/drive$/);
  await expect(page.getByRole('heading', {name:'Home', level:1})).toBeVisible();
  await expect(page.getByRole('heading', {name:'Suggested files'})).toBeVisible();
  const search = page.getByRole('searchbox', {name:'Search in Drive'});
  await search.fill('press kit');
  await expect(page.getByRole('heading', {name:'Search results'})).toBeVisible();
  await page.getByRole('button', {name:'Press kit archive', exact:true}).click();
  const preview = page.getByRole('dialog', {name:'Press kit archive'});
  await expect(preview.getByRole('heading', {name:'Sample preview'})).toBeVisible();
  await preview.getByRole('button', {name:'Close', exact:true}).click();
  await search.focus();
  await expect(search).toBeFocused();
  await search.fill('');
  await expect(search).toHaveValue('');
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
  const more = (name: string) => page.getByRole('button', {name: 'More actions for ' + name, exact:true});
  await expect(page.getByRole('table', {name:'Storage'}).getByRole('row').nth(1)).toContainText('Press kit archive');
  await menu.getByRole('link', {name:'Shared with me'}).click();
  await more('Workshop notes').click();
  await page.getByRole('menuitem', {name:'Report spam'}).click();
  await dismissResult(page, 'Reported as spam.');
  await expect(more('Workshop notes')).toHaveCount(0);
  await menu.getByRole('link', {name:'Spam', exact:true}).click();
  await more('Workshop notes').click();
  await page.getByRole('menuitem', {name:'Not spam'}).click();
  await dismissResult(page, 'Restored.');
  await expect(more('Workshop notes')).toHaveCount(0);
  await menu.getByRole('link', {name:'Storage', exact:true}).click();
  await expect(meter).toHaveAttribute('value', String(baseline));
  await menu.getByRole('link', {name:'Trash', exact:true}).click();
  await more('Previous draft').click();
  await page.getByRole('menuitem', {name:'Delete forever'}).click();
  const confirm = page.getByRole('dialog', {name:'Delete sample forever?'});
  await expect(confirm).toContainText('Previous draft');
  await expect(confirm.getByRole('button', {name:'Cancel'})).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(confirm).toHaveCount(0);
  await expect(more('Previous draft')).toBeFocused();
  await more('Previous draft').click();
  await page.getByRole('menuitem', {name:'Delete forever'}).click();
  await confirm.getByRole('button', {name:'Confirm deletion'}).click();
  await dismissResult(page, 'Sample permanently deleted.');
  await expect(page.locator('#drive-filters summary').first()).toBeFocused();
  await expect(page.getByText('No sample files in this view.')).toBeVisible();
  await menu.getByRole('link', {name:'Storage', exact:true}).click();
  await expect(meter).toHaveAttribute('value', String(baseline - 390));
});

test('Drive desktop alerts are opt-in and only send generic demo updates', async ({page, pagesBase}) => {
  await page.addInitScript(() => {
    const calls: string[] = [];
    class DemoNotification {
      static permission: NotificationPermission = 'default';
      static async requestPermission() {
        calls.push('request');
        DemoNotification.permission = 'granted';
        return DemoNotification.permission;
      }
      constructor(title: string, options: NotificationOptions) { calls.push(`${title}: ${options.body}`); }
    }
    Object.defineProperty(window, 'Notification', {configurable:true, value:DemoNotification});
    Object.assign(window, {driveNotificationCalls:calls});
  });
  const calls = () => page.evaluate(() => (window as Window & {driveNotificationCalls?: string[]}).driveNotificationCalls);
  await page.goto(`${pagesBase}?lang=en#/drive/my-drive`);
  const prompt = page.getByRole('complementary', {name:'Get desktop notifications for important demo events.'});
  await expect(prompt).toBeVisible();
  expect(await calls()).toEqual([]);
  await prompt.getByRole('button', {name:'Turn on', exact:true}).press('Enter');
  const off = page.getByRole('button', {name:'Turn off desktop notifications'});
  await expect(off).toBeFocused();
  await expect(prompt).toHaveCount(0);
  const create = async (name: string) => {
    await page.getByRole('button', {name:'New folder'}).click();
    await page.getByRole('textbox', {name:'Folder name'}).fill(name);
    await page.getByRole('button', {name:'Create folder'}).click();
    await expect(page.getByRole('link', {name, exact:true})).toBeVisible();
  };
  await create('Private sample name');
  expect(await calls()).toEqual(['request', 'Baft Drive demo: Desktop notifications are on for the demo.', 'Baft Drive demo: Sample folder created.']);
  await off.click();
  await create('Another sample');
  expect(await calls()).toHaveLength(3);
});

test('Drive notification prompt stays within narrow RTL bounds, remembers dismissal and handles denial', async ({page, pagesBase}) => {
  await page.setViewportSize({width:320,height:680});
  await page.addInitScript(() => {
    Object.defineProperty(window, 'Notification', {configurable:true, value:class {
      static permission = 'denied';
      static async requestPermission() { return 'denied'; }
    }});
  });
  await page.goto(`${pagesBase}?lang=fa#/drive/my-drive`);
  const prompt = page.getByRole('complementary', {name:/رویدادهای مهم دمو/});
  const settings = page.getByRole('button', {name:'اعلان‌های دسکتاپ', exact:true});
  await expect(prompt).toBeVisible();
  await expect(prompt).toHaveCSS('direction', 'rtl');
  const bounds = (await prompt.boundingBox())!;
  expect(bounds.x).toBeGreaterThanOrEqual(0);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(320);
  await prompt.getByRole('button', {name:'بستن پیشنهاد اعلان'}).click();
  await expect(settings).toBeFocused();
  await page.reload();
  await expect(prompt).toHaveCount(0);
  await settings.click();
  const turnOn = prompt.getByRole('button', {name:'فعال کردن'});
  await expect(turnOn).toBeFocused();
  await turnOn.click();
  await expect(page.getByText('اعلان دسکتاپ در دسترس نیست؛ پیام‌ها همچنان اینجا نمایش داده می‌شوند.')).toBeVisible();
  await expect(settings).toBeFocused();
});

test('Drive Grid responds to available space without stretching sparse results', async ({page, pagesBase}) => {
  await page.setViewportSize({width:1920,height:900});
  await page.goto(`${pagesBase}?lang=en#/drive/my-drive`);
  await page.getByRole('button', {name:'Grid', exact:true}).click();
  const grid = page.locator('.drive-card-grid');
  const cards = grid.locator(':scope > li');
  const tracks = () => grid.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').map(parseFloat));
  const columns = [];
  for (const width of [390, 820, 1100, 1440, 1920]) {
    await page.setViewportSize({width,height:900});
    const sizes = await tracks();
    expect(sizes.every(size => size > 0 && Math.abs(size - sizes[0]) < 1)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    columns.push(sizes.length);
  }
  expect(columns[0]).toBe(1);
  expect(columns[4]).toBeGreaterThanOrEqual(5);
  expect(new Set(columns).size).toBeGreaterThanOrEqual(4);
  expect(columns).toEqual([...columns].sort((a,b) => a - b));
  const originalTracks = await tracks();
  const originalCard = (await cards.first().boundingBox())!.width;
  await page.getByRole('searchbox', {name:'Search in Drive'}).fill('Workshop budget');
  await expect(cards).toHaveCount(1);
  expect(await tracks()).toEqual(originalTracks);
  expect((await cards.first().boundingBox())!.width).toBeCloseTo(originalCard);
});


for (const layout of ['List', 'Grid']) {
  test(`Drive ${layout} actions are anchored, dismissible and independent of preview`, async ({page, pagesBase}) => {
    await page.goto(`${pagesBase}?lang=en#/drive/my-drive`);
    const layoutButton = page.getByRole('button', {name:layout, exact:true});
    await layoutButton.click();
    await expect(layoutButton).toHaveAttribute('aria-pressed', 'true');
    if (layout === 'Grid') await expect(page.locator('.drive-card-grid')).toBeVisible();
    const trigger = page.getByRole('button', {name:'More actions for Release plan'});
    const other = page.getByRole('button', {name:'More actions for Design library'});
    const menu = page.getByRole('menu', {name:'File actions'});
    const details = page.getByRole('dialog', {name:'Release plan', exact:true});
    await trigger.press('ArrowDown');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(menu.getByRole('menuitem', {name:'Open', exact:true})).toBeFocused();
    await expect(details).toHaveCount(0);
    await page.keyboard.press('End');
    await expect(menu.getByRole('menuitem', {name:'Move to Trash'})).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(menu).toBeVisible();
    await other.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(other).toHaveAttribute('aria-expanded', 'true');
    await page.getByRole('heading', {name:'My Drive', level:1}).click();
    await expect(menu).toHaveCount(0);
    await other.click();
    await other.click();
    await expect(menu).toHaveCount(0);
    await trigger.click();
    await menu.getByRole('menuitem', {name:'View details'}).click();
    await expect(details).toBeVisible();
    await expect(details.getByRole('heading', {name:'Sample preview'})).toHaveCount(0);
    await expect(details.getByRole('button', {name:'Close', exact:true})).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(details).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await trigger.click();
    await menu.getByRole('menuitem', {name:'Open', exact:true}).click();
    await expect(details.getByRole('heading', {name:'Sample preview'})).toBeVisible();
    await details.getByRole('button', {name:'Close', exact:true}).click();
    await other.click();
    await menu.getByRole('menuitem', {name:'Open', exact:true}).click();
    await expect(page).toHaveURL(/my-drive\/design$/);
  });
}

test('item actions stay within a narrow RTL viewport in both layouts', async ({page, pagesBase}) => {
  await page.setViewportSize({width:320,height:680});
  // Isolate the file menu from the unrelated fixed notification prompt.
  await page.addInitScript(() => localStorage.setItem('baft.drive.desktop-alerts', 'off'));
  await page.goto(`${pagesBase}?lang=fa#/drive/my-drive`);
  for (const layout of ['فهرست', 'شبکه']) {
    await page.getByRole('button', {name:layout, exact:true}).click();
    const trigger = page.getByRole('button', {name:'عملیات بیشتر برای بودجهٔ کارگاه'});
    await trigger.click();
    const menu = page.getByRole('menu', {name:'عملیات فایل'});
    await expect(menu).toHaveCSS('direction', 'rtl');
    const bounds = (await menu.boundingBox())!;
    expect(bounds.x).toBeGreaterThanOrEqual(0);
    expect(bounds.y).toBeGreaterThanOrEqual(0);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(320);
    expect(bounds.y + bounds.height).toBeLessThanOrEqual(680);
    await menu.getByRole('menuitem', {name:'نمایش جزئیات'}).click();
    const modal = page.getByRole('dialog', {name:'بودجهٔ کارگاه', exact:true});
    await expect(modal).toHaveCSS('direction', 'rtl');
    const modalBounds = (await modal.boundingBox())!;
    expect(modalBounds.x).toBeGreaterThanOrEqual(0);
    expect(modalBounds.x + modalBounds.width).toBeLessThanOrEqual(320);
    await modal.getByRole('button', {name:'بستن', exact:true}).click();
  }
});


test('Drive header search opens chips that combine multiple types with source', async ({page, pagesBase}) => {
  await page.goto(`${pagesBase}?lang=en#/drive/my-drive`);
  const table = page.getByRole('table', {name:'My Drive'});
  await expect(table.getByRole('columnheader', {name:'Owner'})).toHaveCount(0);
  await table.getByRole('button', {name:'Name', exact:true}).click();
  await expect(table.getByRole('columnheader', {name:'Name', exact:true})).toHaveAttribute('aria-sort','ascending');
  await page.getByRole('button', {name:'Search filters', exact:true}).click();
  await page.getByRole('checkbox', {name:'Document', exact:true}).check();
  await page.getByRole('checkbox', {name:'Spreadsheet', exact:true}).check();
  await expect(table).toContainText('Release plan');
  await expect(table).toContainText('Workshop budget');
  await expect(table).not.toContainText('Design library');
  await page.locator('#drive-filters summary').filter({hasText:'Source'}).click();
  await page.getByRole('checkbox', {name:'Computers', exact:true}).check();
  await expect(table).toContainText('No files match your filters.');
  await page.getByRole('button', {name:'Clear filters'}).click();
  await expect(table).toContainText('Design library');
  await page.getByRole('navigation', {name:'Drive navigation'}).locator('..').getByRole('button', {name:'New folder'}).click();
  await expect(page.getByRole('textbox', {name:'Folder name'})).toBeFocused();
});
