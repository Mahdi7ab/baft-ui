import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {createBaftPaginatorIntl} from '../angular/utilities/paginator';

test('the Material paginator provider still supplies labels and a per-instance change stream', () => {
  const first = createBaftPaginatorIntl();
  const second = createBaftPaginatorIntl();
  let changes = 0;
  first.changes.subscribe(() => ++changes);
  second.changes.next();
  assert.equal(changes, 0);
  assert.deepEqual([first.itemsPerPageLabel, first.firstPageLabel, first.lastPageLabel, first.nextPageLabel, first.previousPageLabel],
    ['تعداد در هر صفحه', 'صفحه اول', 'صفحه آخر', 'صفحه بعد', 'صفحه قبل']);
  assert.equal(first.getRangeLabel(1, 20, 24), '۲۱–۲۴ از ۲۴');
  first.changes.next();
  assert.equal(changes, 1);
});

test('the reference app installs no Angular Material or CDK packages', async () => {
  const lock = JSON.parse(await readFile(new URL('../package-lock.json', import.meta.url), 'utf8'));
  assert.deepEqual(Object.keys(lock.packages).filter(path => /(?:^|\/)node_modules\/@angular\/(?:material|cdk)$/.test(path)), []);
});
