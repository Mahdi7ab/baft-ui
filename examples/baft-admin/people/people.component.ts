import {afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, Injector, input, signal, type OnChanges, type SimpleChanges} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {UiButtonComponent, UiFormFieldComponent, UiInputComponent, UiSelectDirective} from '../../../angular';
import {injectBaftId} from '../../../angular/utilities/id';
import {AdminStore} from '../store';
import {normalizeDigits, validateIran} from '../validation/iran';
import {canonicalInquiryMobile, CustomerInquiry, inquiryFixtures, type InquiryState} from './inquiry';
import {ADMIN_INQUIRY_PROVIDER} from './inquiry-provider';

type DestinationKind = 'iban' | 'account' | 'card';
type Destination = {readonly id: string; readonly label: string; readonly masked: string};
type Field = 'alias' | 'national' | 'mobile' | 'destinationLabel' | 'destinationNumber';

@Component({
  selector: 'admin-people',
  imports: [FormsModule, UiButtonComponent, UiFormFieldComponent, UiInputComponent, UiSelectDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './people.component.html',
  styleUrl: './people.component.css',
})
export class AdminPeopleComponent implements OnChanges {
  readonly english = input(false);
  readonly view = input<'customers' | 'accounts'>('customers');
  protected readonly store = inject(AdminStore);
  protected readonly alias = signal('');
  protected readonly search = signal('');
  protected readonly visibleCustomers = computed(() => {
    const query = this.searchKey(this.search());
    return this.store.customers().filter(row => this.searchKey(row.label).includes(query));
  });
  protected readonly customerId = signal<string | null>(null);
  protected readonly customer = computed(() => this.store.customers().find(row => row.id === this.customerId()));
  protected readonly inquiry = signal<InquiryState>({status: 'idle'});
  protected readonly national = signal('');
  protected readonly mobile = signal('');
  protected readonly errors = signal<ReadonlySet<Field>>(new Set());
  protected readonly editing = signal<Destination | null>(null);
  protected readonly destinationLabel = signal('');
  protected readonly destinationKind = signal<DestinationKind>('iban');
  protected readonly destinationNumber = signal('');
  protected readonly destinationSaved = signal(false);
  protected readonly id = injectBaftId('admin-people-');
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly controller = new CustomerInquiry(inject(ADMIN_INQUIRY_PROVIDER), state => this.inquiry.set(state));

  constructor() {
    inject(DestroyRef).onDestroy(() => this.clearInquiry());
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['view'] && !changes['view'].firstChange) {
      this.customerId.set(null);
      this.search.set('');
      this.alias.set('');
      this.clearInquiry();
      this.resetDestination();
      this.errors.set(new Set());
    }
  }

  protected text(english: string, persian: string): string {
    return this.english() ? english : persian;
  }

  protected description(id: string, error: string, hint = ''): string | null {
    return [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || null;
  }

  protected clearError(field: Field): void {
    if (this.errors().has(field)) this.errors.update(errors => new Set([...errors].filter(key => key !== field)));
  }

  protected inputValue(event: Event): string {
    const target = event.currentTarget;
    return target instanceof HTMLInputElement ? target.value : '';
  }

  protected createCustomer(): void {
    const label = this.alias().trim();
    if (!this.isAlias(label)) {
      this.errors.update(errors => new Set([...errors, 'alias']));
      this.focusAfterRender('customer-alias');
      return;
    }
    this.alias.set('');
    this.clearError('alias');
    this.openProfile(this.store.addCustomer(label));
  }

  protected openProfile(id: string): void {
    if (this.customerId() !== id) {
      this.clearInquiry();
      this.customerId.set(id);
    }
    this.focusAfterRender('customer-profile-title');
  }

  protected editInquiry(field: 'national' | 'mobile', value: string): void {
    this[field].set(value);
    this.clearError(field);
    if (this.inquiry().status !== 'idle') this.controller.reset();
  }

  protected loadFixture(kind: keyof typeof inquiryFixtures): void {
    this.editInquiry('national', inquiryFixtures[kind].national);
    this.editInquiry('mobile', inquiryFixtures[kind].mobile);
    this.focusAfterRender('customer-national');
  }

  protected submitInquiry(): void {
    const customer = this.customer();
    if (!customer || customer.verified || this.inquiry().status === 'pending') return;
    const national = normalizeDigits(this.national()).trim();
    const mobile = canonicalInquiryMobile(this.mobile());
    const invalid: Field[] = [];
    if (!validateIran('national', national)) invalid.push('national');
    if (mobile === null) invalid.push('mobile');
    this.errors.update(errors => new Set([...errors, ...invalid]));
    if (invalid.length || mobile === null) {
      this.focusAfterRender(`customer-${invalid[0]}`);
      return;
    }
    void this.controller.run({national, mobile}, () => {
      this.store.verifyCustomer(customer.id);
      this.national.set('');
      this.mobile.set('');
      this.focusAfterRender('customer-profile-title');
    });
  }

  protected openDestination(row: Destination): void {
    this.resetDestination();
    this.editing.set(row);
    this.destinationLabel.set(row.label);
    this.focusAfterRender('destination-label', true);
  }

  protected changeDestinationKind(value: string): void {
    if (value !== 'iban' && value !== 'account' && value !== 'card') return;
    this.destinationKind.set(value);
    this.destinationNumber.set('');
    this.clearError('destinationNumber');
  }

  protected cancelDestinationEdit(): void {
    const id = this.editing()?.id;
    this.resetDestination();
    if (id) this.focusAfterRender(`edit-destination-${id}`);
  }

  protected saveDestination(): void {
    const label = this.destinationLabel().trim();
    const number = normalizeDigits(this.destinationNumber()).trim();
    const kind = this.destinationKind();
    const edit = this.editing();
    const invalid: Field[] = [];
    if (label !== edit?.label && !this.isAlias(label)) invalid.push('destinationLabel');
    if (!(edit && !number) && !validateIran(kind, number)) invalid.push('destinationNumber');
    this.errors.update(errors => new Set([...errors, ...invalid]));
    if (invalid.length) {
      this.focusAfterRender(invalid[0] === 'destinationLabel' ? 'destination-label' : 'destination-number');
      return;
    }
    const masked = edit && !number ? edit.masked : `•••• ${number.replace(/\D/g, '').slice(-4)}`;
    this.store.saveDestination(label, masked, edit?.id);
    this.resetDestination();
    this.destinationSaved.set(true);
    if (edit) this.focusAfterRender(`edit-destination-${edit.id}`);
  }

  private searchKey(text: string): string {
    return text.normalize('NFKC').toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').trim();
  }

  private isAlias(label: string): boolean {
    // These are demo labels, not a second channel for entering financial identifiers.
    return label.length <= 60 && /^(?=.*\p{L})[\p{L}\p{M}\p{Zs}\u200c'’\-]+$/u.test(label);
  }

  private clearInquiry(): void {
    this.controller.reset();
    this.national.set('');
    this.mobile.set('');
    this.clearError('national');
    this.clearError('mobile');
  }

  private resetDestination(): void {
    this.editing.set(null);
    this.destinationLabel.set('');
    this.destinationKind.set('iban');
    this.destinationNumber.set('');
    this.destinationSaved.set(false);
    this.clearError('destinationLabel');
    this.clearError('destinationNumber');
  }

  private focusAfterRender(key: string, selectText = false): void {
    afterNextRender({write: () => {
      const target = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('[data-testid]'))
        .find(node => node.dataset['testid'] === key);
      target?.focus();
      if (selectText && target instanceof HTMLInputElement) target.select();
    }}, {injector: this.injector});
  }
}
