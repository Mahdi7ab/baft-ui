import type {Page} from '@playwright/test';
import {test, expect} from '../helpers/angular-host-fixture';

test.use({viewport: {width: 320, height: 800}});

const dialogTitle = 'تأیید تصمیم تطبیق';
const approve = 'تأیید تطبیق';
const returnForCorrection = 'بازگشت برای اصلاح';
const rowError = 'این مغایرت را بررسی کنید.';

async function openReconciliation(page: Page, angularHostUrl: string) {
  await page.goto(angularHostUrl);
  const region = page.getByRole('region', {name: 'تطبیق آزمایشی تراکنش‌ها', exact: true});
  await expect(region).toBeVisible();
  await expect(region).toHaveAttribute('lang', 'fa');
  await expect(region).toHaveCSS('direction', 'rtl');
  expect(await region.evaluate(element => element.scrollWidth - element.clientWidth)).toBe(0);
  const button = (name: string) => region.getByRole('button', {name, exact: true});
  const heading = (name: string) => region.getByRole('heading', {name, exact: true});
  const checkbox = (id: string) => region.getByRole('checkbox', {name: `بررسی شد: ${id}`, exact: true});
  return {
    region, button, heading,
    first: checkbox('REC-02'), second: checkbox('REC-03'),
    advance: button('ادامه به تصمیم'), back: button('بازگشت به بررسی'),
    reviewDecision: button('مرور و تأیید تصمیم'),
    reason: region.getByRole('textbox', {name: /دلیل تصمیم/}),
    radio: (name: string) => region.getByRole('radio', {name, exact: true}),
    dialog: page.getByRole('dialog', {name: dialogTitle, exact: true}),
    audit: region.getByRole('table', {name: 'گزارش آخرین فعالیت کاربران', exact: true}),
  };
}

type Reconciliation = Awaited<ReturnType<typeof openReconciliation>>;

async function openConfirmation(flow: Reconciliation, decision: string, reason: string) {
  await flow.reviewDecision.press('Enter');
  await expect(flow.dialog.getByRole('heading', {name: dialogTitle, exact: true})).toBeVisible();
  await expect(flow.dialog).toHaveAccessibleDescription(`${decision} — دلیل: ${reason}`);
  await expect(flow.dialog.getByRole('button', {name: 'انصراف', exact: true})).toBeFocused();
}

async function recordDecision(flow: Reconciliation, decision: string, reason: string) {
  const {region, dialog, heading, button, audit} = flow;
  const deliver = button('تحویل پاسخ آزمایشی');
  // The disabled step indicators are buttons, but are not available actions.
  const enabledButtons = region.getByRole('button').and(region.locator(':enabled'));
  const expectLockedDecision = async () => {
    await expect(region.locator('dl dd')).toHaveText([decision, reason]);
    for (const role of ['textbox', 'radio', 'checkbox'] as const) {
      await expect(region.getByRole(role)).toHaveCount(0);
    }
  };

  await dialog.getByRole('button', {name: 'ثبت تصمیم آزمایشی', exact: true}).press('Enter');
  await expect(dialog).toBeHidden();
  await expect(heading('در انتظار ثبت تصمیم')).toBeFocused();
  await expectLockedDecision();
  await expect(audit).toHaveCount(0);
  await expect(enabledButtons).toHaveCount(1);
  await expect(deliver).toBeEnabled();

  // Deliver twice before the pending controls are replaced: only one audit row may result.
  await deliver.evaluate(element => {
    const control = element as HTMLButtonElement;
    control.click();
    control.click();
  });
  await expect(heading('تصمیم ثبت شد')).toBeFocused();
  await expectLockedDecision();
  await expect(enabledButtons).toHaveCount(0);
  await expect(deliver).toHaveCount(0);
  const entry = audit.locator('tbody').getByRole('row');
  await expect(entry).toHaveCount(1);
  await expect(entry.getByRole('cell', {name: `${decision} — ${reason}`, exact: false})).toBeVisible();
}

test('reconciliation validates discrepancies and reason, preserves review, and records approval once', async ({page, angularHostUrl}) => {
  const flow = await openReconciliation(page, angularHostUrl);
  const {first, second, advance, back, heading, reviewDecision, dialog, reason, audit} = flow;

  await advance.press('Enter');
  await expect(first).toBeFocused();
  for (const checkbox of [first, second]) {
    await expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    await expect(checkbox).toHaveAccessibleDescription(rowError);
  }
  await first.press('Space');
  await expect(first).toBeChecked();
  await expect(first).not.toHaveAttribute('aria-invalid', 'true');
  await expect(first).not.toHaveAttribute('aria-describedby', /.+/);
  await advance.press('Enter');
  await expect(second).toBeFocused();
  await expect(second).toHaveAccessibleDescription(rowError);
  await second.press('Space');
  await advance.press('Enter');
  await expect(heading('تصمیم و دلیل')).toBeFocused();

  await back.press('Enter');
  await expect(heading('بررسی مغایرت‌ها')).toBeFocused();
  await expect(first).toBeChecked();
  await expect(second).toBeChecked();
  await advance.press('Enter');
  await flow.radio(approve).check();
  await reviewDecision.press('Enter');
  await expect(reason).toBeFocused();
  await expect(reason).toHaveAttribute('aria-invalid', 'true');
  await expect(reason).toHaveAccessibleDescription(/دلیل تصمیم را وارد کنید\./);
  await expect(dialog).toHaveCount(0);

  const explanation = 'مبالغ پس از بررسی با دفتر تطبیق داده شد.';
  await reason.fill(explanation);
  await expect(reason).not.toHaveAttribute('aria-invalid', 'true');
  await openConfirmation(flow, approve, explanation);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(reviewDecision).toBeFocused();
  await expect(reason).toHaveValue(explanation);
  await expect(flow.radio(approve)).toBeChecked();
  await expect(audit).toHaveCount(0);

  await openConfirmation(flow, approve, explanation);
  await recordDecision(flow, approve, explanation);
});

test('reconciliation cancels and then records a return for correction once', async ({page, angularHostUrl}) => {
  const flow = await openReconciliation(page, angularHostUrl);
  const explanation = 'سند اصلاحی برای مغایرت لازم است.';
  await flow.first.check();
  await flow.second.check();
  await flow.advance.press('Enter');
  await flow.radio(returnForCorrection).check();
  await flow.reason.fill(explanation);
  await openConfirmation(flow, returnForCorrection, explanation);
  await flow.dialog.getByRole('button', {name: 'انصراف', exact: true}).press('Enter');
  await expect(flow.dialog).toBeHidden();
  await expect(flow.reviewDecision).toBeFocused();
  await expect(flow.radio(returnForCorrection)).toBeChecked();
  await expect(flow.reason).toHaveValue(explanation);
  await expect(flow.audit).toHaveCount(0);

  await openConfirmation(flow, returnForCorrection, explanation);
  await recordDecision(flow, returnForCorrection, explanation);
});
