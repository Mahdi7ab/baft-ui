import {createRequire} from 'node:module';
import type {Page, TestInfo} from '@playwright/test';
import type {AxeResults, RunOptions} from 'axe-core';
import {test, expect} from '../helpers/angular-host-fixture';

const axePath = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const transferSelector = '[data-host-transfer]';
const options: RunOptions = {
  runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']},
};

async function auditTransfer(page: Page, testInfo: TestInfo, stage: string) {
  await test.step(`axe: ${stage}`, async () => {
    const report = await page.evaluate(async ({selector, options}) => {
      const {axe} = window as Window & {axe: {run(selector: string, options: RunOptions): Promise<AxeResults>}};
      const {passes, violations, incomplete} = await axe.run(selector, options);
      const summarize = (rules: AxeResults['violations']) => rules.map(({id, help, nodes}) => ({
        id, help, nodes: nodes.map(({target, failureSummary}) => ({target, failureSummary})),
      }));
      // A reported rule alone does not prove any text was measured. Require a
      // numeric ratio on a completed check; incomplete checks do not count.
      const measuredText = [...passes, ...violations]
        .filter(rule => rule.id === 'color-contrast')
        .flatMap(rule => rule.nodes.flatMap(({target, any}) => any
          .filter(check => check.id === 'color-contrast' && Number.isFinite(check.data?.contrastRatio))
          .map(check => ({target, ratio: check.data.contrastRatio as number}))));
      return {measuredText, violations: summarize(violations), needsManualReview: summarize(incomplete)};
    }, {selector: transferSelector, options});

    await testInfo.attach(`axe-${stage}`, {body: JSON.stringify(report, null, 2), contentType: 'application/json'});
    if (report.needsManualReview.length) {
      testInfo.annotations.push({type: 'axe manual review', description: `${stage}: ${report.needsManualReview.map(rule => rule.id).join(', ')}`});
    }
    expect.soft(report.violations, `${stage}: confirmed axe violations`).toEqual([]);
    expect.soft(report.measuredText.length, `${stage}: axe measured text contrast`).toBeGreaterThan(0);
  });
}

for (const theme of ['light', 'dark'] as const) {
  test(`Angular transfer has no detected axe violations (${theme})`, async ({page, angularHostUrl}, testInfo) => {
    test.setTimeout(60_000);
    await page.emulateMedia({colorScheme: theme, reducedMotion: 'reduce', forcedColors: 'none'});
    await page.goto(angularHostUrl);
    await page.evaluate(theme => { document.documentElement.dataset.theme = theme; }, theme);
    const transfer = page.locator(transferSelector);
    await expect(transfer).toBeVisible();
    await expect(transfer).toHaveCSS('color-scheme', theme);
    await page.addScriptTag({path: axePath});

    const button = (name: string) => transfer.getByRole('button', {name, exact: true});
    const heading = transfer.getByRole('heading', {level: 3});
    const amount = transfer.getByRole('textbox', {name: /Amount \(USD\)/});
    const scanStage = async (stage: string, title: string) => {
      await expect(heading).toHaveText(title);
      await auditTransfer(page, testInfo, stage);
    };

    await expect(amount).toBeVisible();
    await auditTransfer(page, testInfo, 'form');
    await button('Review transfer').click();
    await expect(amount).toHaveAttribute('aria-invalid', 'true');
    await expect(transfer.locator('#transfer-amount-error')).toBeVisible();
    await auditTransfer(page, testInfo, 'validation');

    await transfer.getByRole('combobox', {name: /From account/}).selectOption('everyday');
    await transfer.getByRole('combobox', {name: /To account/}).selectOption('reserve');
    await amount.fill('20.05');
    await button('Review transfer').click();
    await scanStage('review', 'Review transfer');
    await button('Confirm mock transfer').click();
    await scanStage('pending', 'Awaiting mock response');
    await button('Simulate a lost response').click();
    await scanStage('unknown', 'Mock transfer status unknown');
    await button('Retry same mock transfer').click();
    await expect(heading).toHaveText('Awaiting mock response');
    await button('Deliver mock response').click();
    await expect(transfer.locator('[data-transfer="reference"]')).not.toBeEmpty();
    await scanStage('receipt', 'Mock transfer receipt');
  });
}
