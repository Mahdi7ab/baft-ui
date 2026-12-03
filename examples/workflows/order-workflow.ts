import {formatBaftNumber} from '../../shared/utilities/format';

export const productName = 'دفتر برنامه‌ریزی هفتگی';
export const fields = [
  {name: 'recipient', label: 'نام گیرنده', hint: 'نام و نام خانوادگی را وارد کنید.', inputMode: 'text', dir: 'auto', maxLength: 80},
  {name: 'quantity', label: 'تعداد', hint: 'بین ۱ تا ۹۹، مثلاً ۲', inputMode: 'numeric', dir: 'ltr', maxLength: 2},
] as const;

export type Field = typeof fields[number]['name'];
export type Draft = Readonly<Record<Field, string>>;
export type Errors = Readonly<Partial<Record<Field, string>>>;
export type Order = Readonly<{recipient: string; quantity: number}>;
export type OrderRequest = Readonly<{requestId: string; order: Order}>;
export type Receipt = Readonly<{orderNumber: string; order: Order}>;
export type Registration =
  | {ok: true; receipt: Receipt}
  | {ok: false; reason: 'temporarily-unavailable'}
  | {ok: false; reason: 'insufficient-stock'; available: number};
export interface OrderHost {
  register(request: OrderRequest): Promise<Registration>;
}

const emptyDraft: Draft = {recipient: '', quantity: ''};
const simulatedAvailable = 5;
const stockError = (available: number) => available > 0
  ? `سفارشی ثبت نشد. فقط ${formatBaftNumber(available)} عدد موجود است؛ تعداد را کم کنید.`
  : 'سفارشی ثبت نشد. این کالا فعلاً موجود نیست.';
const normalizeDigits = (text: string) => text.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15));

export function validateOrder(draft: Draft, available?: number): {ok: true; order: Order} | {ok: false; errors: Errors} {
  const recipient = draft.recipient.trim();
  const rawQuantity = normalizeDigits(draft.quantity.trim());
  const quantity = Number(rawQuantity);
  const errors: Partial<Record<Field, string>> = {};
  if (recipient.length < 2 || recipient.length > 80) errors.recipient = 'نام گیرنده باید بین ۲ تا ۸۰ نویسه باشد.';
  if (!/^[0-9]{1,2}$/.test(rawQuantity) || quantity < 1 || quantity > 99) errors.quantity = 'تعداد را به‌صورت عددی بین ۱ تا ۹۹ وارد کنید.';
  else if (available !== undefined && quantity > available) errors.quantity = stockError(available);
  return Object.keys(errors).length ? {ok: false, errors} : {ok: true, order: {recipient, quantity}};
}

/** In-memory fixture: reject before writing, then replay an existing receipt for the same key. */
export function createSimulatedOrderHost(wait = () => new Promise<void>(resolve => setTimeout(resolve, 1000))): OrderHost {
  const attempted = new Set<string>();
  const receipts = new Map<string, Receipt>();
  let sequence = 1041;
  return {
    async register({requestId, order}) {
      await wait();
      const existing = receipts.get(requestId);
      if (existing) return {ok: true, receipt: existing};
      if (order.quantity > simulatedAvailable) return {ok: false, reason: 'insufficient-stock', available: simulatedAvailable};
      if (!attempted.has(requestId)) {
        attempted.add(requestId);
        return {ok: false, reason: 'temporarily-unavailable'};
      }
      const receipt = {orderNumber: `ORD-${++sequence}`, order: {...order}};
      receipts.set(requestId, receipt);
      return {ok: true, receipt};
    },
  };
}

export type FocusTarget = 'errors' | 'pending' | 'failure' | 'success' | 'result' | 'recipient';
export type WorkflowState = {draft: Draft; focus: FocusTarget | null} & (
  | {phase: 'editing'; errors: Errors; available?: number}
  | {phase: 'pending' | 'failed'; request: OrderRequest}
  | {phase: 'success' | 'result'; receipt: Receipt}
);

export function createOrderWorkflow(host: OrderHost = createSimulatedOrderHost()) {
  let state: WorkflowState = {phase: 'editing', draft: emptyDraft, errors: {}, focus: null};
  const listeners = new Set<() => void>();
  const publish = (next: WorkflowState) => {
    state = next;
    for (const listener of listeners) listener();
  };
  return {
    snapshot: () => state,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {listeners.delete(listener);};
    },
    edit(field: Field, value: string) {
      if (state.phase !== 'editing') return;
      const draft = {...state.draft, [field]: value};
      const validation = validateOrder(draft, state.available);
      const errors = {...state.errors};
      if (errors[field] || (field === 'quantity' && state.available !== undefined)) {
        errors[field] = validation.ok ? undefined : validation.errors[field];
      }
      publish({...state, draft, errors, focus: null});
    },
    async submit() {
      const {draft} = state;
      let request: OrderRequest;
      if (state.phase === 'failed') {
        request = state.request;
      } else if (state.phase === 'editing') {
        const validation = validateOrder(draft, state.available);
        if (!validation.ok) {
          publish({...state, errors: validation.errors, focus: 'errors'});
          return;
        }
        request = {requestId: globalThis.crypto.randomUUID(), order: validation.order};
      } else return; // Synchronous guard covers Enter/click before the UI renders disabled.
      publish({phase: 'pending', draft, request, focus: 'pending'});
      let response: Registration;
      try {
        response = await host.register(request);
      } catch {
        response = {ok: false, reason: 'temporarily-unavailable'};
      }
      if (response.ok) publish({phase: 'success', draft, receipt: response.receipt, focus: 'success'});
      else if (response.reason === 'insufficient-stock') {
        // The host guarantees nothing was saved. Discard the old key and let the user correct the draft.
        publish({phase: 'editing', draft, available: response.available,
          errors: {quantity: stockError(response.available)}, focus: 'errors'});
      } else publish({phase: 'failed', draft, request, focus: 'failure'});
    },
    viewResult() {
      if (state.phase === 'success') publish({...state, phase: 'result', focus: 'result'});
    },
    startAnother() {
      if (state.phase === 'result') publish({phase: 'editing', draft: emptyDraft, errors: {}, focus: 'recipient'});
    },
  };
}

export function errorItems(errors: Errors, id: (name: Field) => string) {
  return fields.flatMap(({name}) => errors[name] ? [{fieldId: id(name), message: errors[name]}] : []);
}

export const workflowCopy = {
  title: 'ثبت سفارش',
  intro: `نام گیرنده و تعداد دفتر را وارد کنید. در این نمونه، بیش از ${formatBaftNumber(simulatedAvailable)} عدد خطای موجودی می‌دهد. اولین ارسالِ در محدودهٔ موجودی هم با خطای موقت روبه‌رو می‌شود.`,
  pending: 'در حال ثبت سفارش…',
  failure: 'ثبت سفارش موقتاً ممکن نیست',
  failureDetail: 'اطلاعات واردشده حفظ شده است. برای ارسال دوبارهٔ همین سفارش، «تلاش دوباره» را بزنید.',
  retry: 'تلاش دوباره',
  success: 'سفارش ثبت شد',
  successDetail: 'برای دریافت شمارهٔ پیگیری و بررسی اطلاعات ثبت‌شده، جزئیات سفارش را ببینید.',
  view: 'مشاهدهٔ نتیجه',
  result: 'جزئیات سفارش ثبت‌شده',
  another: 'ثبت سفارش دیگر',
} as const;

export function receiptDetails(receipt: Receipt) {
  return [
    {label: 'شمارهٔ پیگیری', value: receipt.orderNumber},
    {label: 'نام گیرنده', value: receipt.order.recipient},
    {label: 'کالا', value: productName},
    {label: 'تعداد', value: formatBaftNumber(receipt.order.quantity)},
  ];
}

export function focusWorkflow(root: HTMLElement | null, target: FocusTarget | null) {
  if (!target) return;
  const selector = target === 'errors' ? '.bf-error-summary' : `[data-order-focus="${target}"]`;
  root?.querySelector<HTMLElement>(selector)?.focus();
}
