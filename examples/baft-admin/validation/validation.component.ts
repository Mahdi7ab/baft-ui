import {afterNextRender, ChangeDetectionStrategy, Component, ElementRef, inject, Injector, input, signal} from '@angular/core';
import {takeUntilDestroyed, toSignal} from '@angular/core/rxjs-interop';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {BaftDatePicker, ExactAmountDirective, UiButtonComponent, UiFormFieldComponent, UiInputComponent,
  type ExactAmount, type ExactAmountPolicy} from '../../../angular';
import {injectBaftId} from '../../../angular/utilities/id';
import {defaultIranAccountPolicy, type IranValidationKind} from './iran';
import {iranValidator} from './iran.validator';

type Copy = readonly [english: string, persian: string];
type Field = {
  readonly kind: IranValidationKind;
  readonly label: Copy;
  readonly format: Copy;
  readonly mode: 'numeric' | 'tel' | 'text';
  readonly optional?: boolean;
};

const identity: readonly Field[] = [
  {kind: 'national', label: ['National ID', 'کد ملی'], mode: 'numeric',
    format: ['Enter 10 digits that are not all identical. Format only.', '۱۰ رقم وارد کنید؛ همهٔ رقم‌ها نباید یکسان باشند. فقط بررسی قالب.']},
  {kind: 'mobile', label: ['Mobile number', 'شماره همراه'], mode: 'tel',
    format: ['Enter 09 followed by 9 digits, or use +98 instead of the leading 0.', 'پس از ۰۹، ۹ رقم وارد کنید؛ یا به‌جای صفر اول از ‎+98 استفاده کنید.']},
  {kind: 'landline', label: ['Landline number', 'شماره تلفن ثابت'], mode: 'tel', optional: true,
    format: ['Optional. Enter 0 and 10 digits including the area code, or use +98 instead of 0.', 'اختیاری. پس از صفر، ۱۰ رقم همراه با پیش‌شماره وارد کنید؛ یا به‌جای صفر اول از ‎+98 استفاده کنید.']},
  {kind: 'postal', label: ['Postal code', 'کد پستی'], mode: 'numeric',
    format: ['Enter 10 digits without spaces.', '۱۰ رقم بدون فاصله وارد کنید.']},
];

const {minLength, maxLength} = defaultIranAccountPolicy;
const banking: readonly Field[] = [
  {kind: 'card', label: ['Card number', 'شماره کارت'], mode: 'numeric',
    format: ['Enter 16 digits with a valid check digit.', '۱۶ رقم با رقم کنترل معتبر وارد کنید.']},
  {kind: 'iban', label: ['IBAN (Sheba)', 'شماره شبا'], mode: 'text',
    format: ['Enter IR followed by 24 digits with valid check digits.', 'پس از IR، ۲۴ رقم با رقم‌های کنترل معتبر وارد کنید.']},
  {kind: 'account', label: ['Account number', 'شماره حساب'], mode: 'numeric',
    format: [`Enter ${minLength}–${maxLength} digits for this demo.`, 'برای این نمونه ۶ تا ۲۰ رقم وارد کنید.']},
];

function identifier(kind: IranValidationKind, required = true) {
  return new FormControl('', {nonNullable: true, validators: iranValidator(kind, {required})});
}

@Component({
  selector: 'admin-validation',
  standalone: true,
  imports: [ReactiveFormsModule, BaftDatePicker, ExactAmountDirective, UiButtonComponent, UiFormFieldComponent, UiInputComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './validation.component.html',
  styleUrl: './validation.component.css',
})
export class AdminValidationComponent {
  readonly english = input(false);
  protected readonly id = injectBaftId('baft-admin-validation-');
  protected readonly groups = [
    {title: ['Identity and contact', 'هویت و اطلاعات تماس'] as const, fields: identity},
    {title: ['Banking identifiers', 'شناسه‌های بانکی'] as const, fields: banking},
  ];
  protected readonly amountPolicy: ExactAmountPolicy = {unit: 'IRR', scale: 0};
  protected readonly form = new FormGroup({
    national: identifier('national'), mobile: identifier('mobile'), landline: identifier('landline', false), postal: identifier('postal'),
    card: identifier('card'), iban: identifier('iban'), account: identifier('account'),
    readOnlyAccount: new FormControl('000123456', {nonNullable: true, validators: iranValidator('account')}),
    disabledAccount: new FormControl({value: '', disabled: true}, {nonNullable: true, validators: iranValidator('account', {required: true})}),
    amount: new FormControl<ExactAmount | null>(null, Validators.required),
    date: new FormControl<string | null>(null, Validators.required),
  });
  private readonly events = toSignal(this.form.events);
  private readonly attempted = signal(false);
  protected readonly checked = signal(false);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => this.checked.set(false));
  }

  protected text(english: string, persian: string): string {
    return this.english() ? english : persian;
  }

  protected error(key: keyof typeof this.form.controls, fallback: string): string {
    this.events(); // Also refresh after a reactive control changes outside an input event (e.g. blur or calendar validation).
    const control = this.form.controls[key];
    if (!control.invalid || (!control.touched && !this.attempted())) return '';
    if (control.hasError('exactAmount')) return fallback;
    if (control.hasError('required')) return key === 'date'
      ? this.text('Choose a date in the Persian calendar.', 'تاریخی از تقویم شمسی انتخاب کنید.')
      : this.text('This field is required.', 'تکمیل این فیلد الزامی است.');
    return fallback;
  }

  protected check(): void {
    this.attempted.set(true);
    this.checked.set(this.form.valid);
    if (this.form.valid) return;
    const keys = [...identity, ...banking].map(({kind}) => kind);
    const first = ([...keys, 'amount', 'date'] as const).find(key => this.form.controls[key].invalid);
    if (first) this.focusAfterRender(first);
  }

  protected reset(): void {
    // Blur the calendar before reset so its touched callback cannot re-mark the cleared form.
    this.focus('national');
    this.form.reset();
    this.attempted.set(false);
    this.checked.set(false);
  }

  private focusAfterRender(key: string): void {
    afterNextRender({write: () => this.focus(key)},
      {injector: this.injector});
  }
  private focus(key: string): void {
    this.host.nativeElement.ownerDocument.getElementById(`${this.id}-${key}`)?.focus();
  }
}
