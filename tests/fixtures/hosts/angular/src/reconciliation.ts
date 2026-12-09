import {afterNextRender, Component, computed, ElementRef, inject, Injector, signal} from '@angular/core';
import {AuditLogTableComponent, BaftDataGridComponent, BaftStepbarComponent, ConfirmDialogComponent,
  UiButtonComponent, UiFormFieldComponent, UiGridColumnDirective, UiInputComponent, type AuditLogEntry} from '../baft/angular';
import {backToReview, completeDecision, enterDecision, initialReconciliation, isUnreviewed,
  reconciliationRows, submitDecision, updateReview, type Decision} from './reconciliation-state';

type Row = (typeof reconciliationRows)[number];
const decisionLabel = {approve: 'تأیید تطبیق', return: 'بازگشت برای اصلاح'} as const;

@Component({
  selector: 'fixture-reconciliation',
  imports: [AuditLogTableComponent, BaftDataGridComponent, BaftStepbarComponent, ConfirmDialogComponent,
    UiButtonComponent, UiFormFieldComponent, UiGridColumnDirective, UiInputComponent],
  styles: `
    :host { display: block; min-inline-size: 0; max-inline-size: 64rem; }
    .actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block: var(--ui-space-3); }
    .choices { display: flex; flex-wrap: wrap; gap: var(--ui-space-3); margin: 0 0 var(--ui-space-3); border-color: var(--ui-border); }
    .row-error { display: block; color: var(--ui-danger); }
    textarea { box-sizing: border-box; inline-size: 100%; }
    dd { margin-inline-start: 0; margin-block-end: var(--ui-space-2); overflow-wrap: anywhere; }
  `,
  template: `
    <section lang="fa" dir="rtl" aria-labelledby="reconciliation-title">
      <h2 id="reconciliation-title">تطبیق آزمایشی تراکنش‌ها</h2>
      <p>مبلغ صورت‌حساب و دفتر را مقایسه کنید و برای تصمیم خود دلیل بنویسید. این نمونه هیچ تراکنش واقعی را تغییر نمی‌دهد.</p>
      <baft-stepbar label="مراحل تطبیق" [steps]="steps" [selectedIndex]="step()" />
      @let current = state();
      @switch (current.phase) {
        @case ('review') {
          <h3 id="reconciliation-stage" tabindex="-1">بررسی مغایرت‌ها</h3>
          <p>علامت بررسی فقط نشان می‌دهد مغایرت را دیده‌اید؛ مبلغ را تغییر نمی‌دهد.</p>
          <baft-data-grid label="مقایسهٔ صورت‌حساب و دفتر" [rows]="rows" [rowKey]="rowKey">
            <ng-template uiGridColumn="id" header="مرجع" let-row><bdi dir="ltr">{{ row.id }}</bdi></ng-template>
            <ng-template uiGridColumn="statement" header="صورت‌حساب" let-row><bdi dir="ltr">{{ row.statement }}</bdi></ng-template>
            <ng-template uiGridColumn="ledger" header="دفتر" let-row><bdi dir="ltr">{{ row.ledger }}</bdi></ng-template>
            <ng-template uiGridColumn="review" header="بررسی ردیف" let-row>
              @if (row.needsReview) {
                @let invalid = rowError(row.id);
                <label>
                  <input type="checkbox" [id]="'review-' + row.id" [checked]="current.reviewed.includes(row.id)"
                    [attr.aria-label]="'بررسی شد: ' + row.id" [attr.aria-invalid]="invalid ? 'true' : null"
                    [attr.aria-describedby]="invalid ? 'error-' + row.id : null" (change)="review(row.id, $event)" />
                  بررسی شد
                </label>
                @if (invalid) { <span class="row-error" [id]="'error-' + row.id">این مغایرت را بررسی کنید.</span> }
              } @else { بدون مغایرت }
            </ng-template>
          </baft-data-grid>
          <div class="actions"><button app-button type="button" (click)="advance()">ادامه به تصمیم</button></div>
        }
        @case ('decision') {
          <h3 id="reconciliation-stage" tabindex="-1">تصمیم و دلیل</h3>
          <form novalidate (submit)="openConfirmation($event)">
            <fieldset class="choices">
              <legend>نتیجهٔ بررسی</legend>
              <label><input type="radio" name="reconciliation-decision" [checked]="decision() === 'approve'" (change)="decision.set('approve')" /> تأیید تطبیق</label>
              <label><input type="radio" name="reconciliation-decision" [checked]="decision() === 'return'" (change)="decision.set('return')" /> بازگشت برای اصلاح</label>
            </fieldset>
            <app-form-field label="دلیل تصمیم" controlId="reconciliation-reason" hint="حداکثر ۳۰۰ نویسه" [error]="reasonError()" required>
              <textarea app-input id="reconciliation-reason" rows="3" required [value]="reason()"
                [attr.aria-invalid]="reasonError() ? 'true' : null"
                [attr.aria-describedby]="reasonError() ? 'reconciliation-reason-hint reconciliation-reason-error' : 'reconciliation-reason-hint'"
                (input)="editReason($event)"></textarea>
            </app-form-field>
            <div class="actions">
              <button app-button type="button" variant="secondary" (click)="back()">بازگشت به بررسی</button>
              <button app-button id="reconciliation-confirm" type="submit">مرور و تأیید تصمیم</button>
            </div>
          </form>
          @if (confirmation(); as data) { <app-confirm-dialog [data]="data" (result)="resolveConfirmation($event)" /> }
        }
        @case ('pending') {
          <h3 id="reconciliation-stage" tabindex="-1">در انتظار ثبت تصمیم</h3>
          <p>تصمیم ارسال شده و قابل ویرایش نیست.</p>
          <dl><dt>تصمیم</dt><dd>{{ labels[current.submission.decision] }}</dd><dt>دلیل</dt><dd>{{ current.submission.reason }}</dd></dl>
          <button app-button type="button" (click)="deliver()">تحویل پاسخ آزمایشی</button>
        }
        @case ('complete') {
          <h3 id="reconciliation-stage" tabindex="-1">تصمیم ثبت شد</h3>
          <p>این تصمیم فقط‌خواندنی است و در تاریخچهٔ همین نمونه ثبت شده است.</p>
          <dl><dt>تصمیم</dt><dd>{{ labels[current.submission.decision] }}</dd><dt>دلیل</dt><dd>{{ current.submission.reason }}</dd></dl>
          <h4>تاریخچهٔ تصمیم</h4>
          <app-audit-log-table [entries]="auditEntries()" />
        }
      }
    </section>
  `,
})
export class FixtureReconciliation {
  readonly #host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly #injector = inject(Injector);
  readonly state = signal(initialReconciliation);
  readonly checkedAttempt = signal(false);
  readonly decision = signal<Decision>('approve');
  readonly reason = signal('');
  readonly reasonError = signal('');
  readonly candidate = signal<ReturnType<typeof submitDecision> | null>(null);
  readonly recordedAt = signal('');
  readonly rows = reconciliationRows;
  readonly rowKey = (row: Row) => row.id;
  readonly labels = decisionLabel;
  readonly steps = ['بررسی', 'تصمیم', 'ثبت'].map(label => ({label, disabled: true}));
  readonly step = computed(() => this.state().phase === 'review' ? 0 : this.state().phase === 'decision' ? 1 : 2);
  readonly confirmation = computed(() => {
    const snapshot = this.candidate();
    if (snapshot?.phase !== 'pending') return null;
    return {title: 'تأیید تصمیم تطبیق', message: `${decisionLabel[snapshot.submission.decision]} — دلیل: ${snapshot.submission.reason}`,
      cancelLabel: 'انصراف', confirmLabel: 'ثبت تصمیم آزمایشی'};
  });
  readonly auditEntries = computed<readonly AuditLogEntry[]>(() => {
    const state = this.state();
    if (state.phase !== 'complete') return [];
    return [{id: 'DEMO-REC-1', actorDisplayName: 'بازبین نمونه', action: `${decisionLabel[state.submission.decision]} — ${state.submission.reason}`,
      httpMethod: 'MOCK', route: 'DEMO-REC-1', occurredAt: this.recordedAt(), level: 'info', statusCode: 200, durationMilliseconds: 0}];
  });

  rowError(id: string) { return this.checkedAttempt() && isUnreviewed(this.state(), id); }
  review(id: string, event: Event) { this.state.update(state => updateReview(state, id, (event.target as HTMLInputElement).checked)); }

  advance() {
    const state = this.state();
    if (state.phase !== 'review') return;
    const next = enterDecision(state);
    if (next === state) {
      this.checkedAttempt.set(true);
      const first = this.rows.find(row => isUnreviewed(state, row.id));
      if (first) this.focus(`review-${first.id}`);
      return;
    }
    this.checkedAttempt.set(false);
    this.state.set(next);
    this.focus('reconciliation-stage');
  }

  back() {
    if (this.state().phase !== 'decision' || this.candidate()) return;
    this.state.update(backToReview);
    this.reasonError.set('');
    this.focus('reconciliation-stage');
  }

  editReason(event: Event) {
    this.reason.set((event.target as HTMLTextAreaElement).value);
    this.reasonError.set('');
  }

  openConfirmation(event: Event) {
    event.preventDefault();
    if (this.state().phase !== 'decision' || this.candidate()) return;
    const next = submitDecision(this.state(), this.decision(), this.reason());
    if (next.phase !== 'pending') {
      this.reasonError.set(this.reason().trim() ? 'دلیل تصمیم نباید بیشتر از ۳۰۰ نویسه باشد.' : 'دلیل تصمیم را وارد کنید.');
      this.focus('reconciliation-reason');
      return;
    }
    this.candidate.set(next);
  }

  resolveConfirmation(confirmed: boolean) {
    const snapshot = this.candidate();
    if (snapshot?.phase !== 'pending' || this.state().phase !== 'decision') return;
    this.candidate.set(null);
    if (confirmed) this.state.set(snapshot);
    this.focus(confirmed ? 'reconciliation-stage' : 'reconciliation-confirm');
  }

  deliver() {
    const current = this.state();
    if (current.phase !== 'pending') return;
    this.recordedAt.set(new Date().toISOString());
    this.state.set(completeDecision(current));
    this.focus('reconciliation-stage');
  }

  private focus(id: string) {
    afterNextRender(() => this.#host.nativeElement.querySelector<HTMLElement>(`#${id}`)?.focus(), {injector: this.#injector});
  }
}
