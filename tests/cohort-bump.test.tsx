import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {cohortTableModel, type BaftCohort} from '../shared/cohort-table';
import {bumpChartModel, type BaftRankSeries} from '../shared/bump-chart';
import {BaftCohortTable, BaftBumpChart} from '../react';
import * as vue from '../vue';

const periods = ['Q1', 'Q2', 'Q3', 'Q4'];
const cohorts: BaftCohort[] = [{label: 'January', size: 80, retained: [80, 40, 0, null]},
  {label: 'February', size: 20, retained: [20, 5, null, null]}];
const series: BaftRankSeries[] = [{label: 'Web', ranks: [2, 1, null, 3]}, {label: 'Store', ranks: [1, 2, 2, 1]}];

test('cohort retention uses original sizes and distinguishes zero from unobserved periods', () => {
  const m = cohortTableModel(periods, cohorts, 'en');
  if (m.error !== null) return assert.fail(m.error);
  assert.deepEqual(m.rows[0].cells.map(cell => cell?.rate ?? null), ['100%', '50%', '0%', null]);
  assert.deepEqual(m.rows[1].cells[1], {count: '5', rate: '25%', level: 1});
  assert.equal(m.rows[0].size, '80');
  assert.ok(cohortTableModel(['Q'], [{label: 'A', size: 0, retained: [0]}]).error);
  assert.ok(cohortTableModel(['Q'], [{label: 'A', size: 2, retained: [3]}]).error);
  assert.ok(cohortTableModel(['Q'], [{label: 'A', size: 2, retained: []}]).error);
  assert.ok(cohortTableModel(['Q', 'Q'], cohorts).error);
  assert.ok(cohortTableModel(Array(25).fill('Q'), []).error);
  assert.ok(cohortTableModel(['Q'], [{label: 'A', size: 2, retained: [NaN]}]).error);
});

test('rank chart uses a top rank, mirrors chronological direction and breaks lines at missing periods', () => {
  const ltr = bumpChartModel(periods, series, 'en', 'ltr'), rtl = bumpChartModel(periods, series, 'fa', 'rtl');
  if (ltr.error !== null || rtl.error !== null) return assert.fail('Expected valid chart');
  assert.deepEqual(ltr.rows[0].points.map(point => point?.y ?? null), [50, 0, null, 100]);
  assert.equal(ltr.rows[0].path, 'M12.5 50 L37.5 0  M87.5 100');
  assert.equal(rtl.rows[0].points[0]?.x, 87.5);
  assert.ok(bumpChartModel(periods, [{label: 'A', ranks: [1, 0, 2, 3]}]).error);
  assert.ok(bumpChartModel(periods, [{label: 'A', ranks: [1]}]).error);
  assert.ok(bumpChartModel(periods, [{label: 'A', ranks: [null, null, null, null]}]).error);
  assert.ok(bumpChartModel(['A', 'A'], []).error);
  assert.ok(bumpChartModel(['A', 'B'], [{label: 'A', ranks: [1, 11]}]).error);
});

test('React and Vue expose semantic retention and rank tables during SSR', async () => {
  const ssr = (component: any, props: object) => renderToString(createSSRApp({render: () => h(component, props)}));
  for (const html of [renderToStaticMarkup(<BaftCohortTable label="Retention" periods={periods} cohorts={cohorts} locale="en"/>),
    await ssr(vue.BaftCohortTable, {label: 'Retention', periods, cohorts, locale: 'en'})]) {
    assert.match(html, /scope="row"/); assert.match(html, /scope="col"/);
    assert.match(html, /Not observed/); assert.match(html, /0%/);
  }
  for (const html of [renderToStaticMarkup(<BaftBumpChart label="Ranks" periods={periods} series={series} locale="en"/>),
    await ssr(vue.BaftBumpChart, {label: 'Ranks', periods, series, locale: 'en'})]) {
    assert.match(html, /<details/); assert.match(html, /View rank data/); assert.match(html, /No data/);
    assert.match(html, /aria-hidden="true"/); assert.match(html, /scope="row"/);
  }
});
