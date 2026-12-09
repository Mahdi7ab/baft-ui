import type {TransferQuote} from './transfer-quote';

export type MockTransferRequest = Readonly<{key: string; quote: TransferQuote}>;
type MockTransferReceipt = Readonly<{reference: string}>;

function terms({from, to, amount, fee, total}: TransferQuote) {
  return JSON.stringify([from, to, ...[amount, fee, total].map(({unit, scale, minorUnits}) => [unit, scale, minorUnits])]);
}

/** In-memory fixture only; not a payment service or a durable idempotency store. */
export class MockTransferLedger {
  #sequence = 0;
  #attempts = 0;
  readonly #records = new Map<string, {terms: string; receipt: MockTransferReceipt}>();

  get attempts() { return this.#attempts; }
  get registrations() { return this.#records.size; }

  prepare(quote: TransferQuote): MockTransferRequest {
    const {from, to, amount, fee, total} = quote;
    return Object.freeze({
      key: `DEMO-${++this.#sequence}`,
      quote: Object.freeze({from, to, amount: Object.freeze({...amount}), fee: Object.freeze({...fee}), total: Object.freeze({...total})}),
    });
  }

  send({key, quote}: MockTransferRequest): MockTransferReceipt {
    this.#attempts++;
    const sentTerms = terms(quote);
    const existing = this.#records.get(key);
    if (existing) {
      if (existing.terms !== sentTerms) throw new Error('Mock transfer key reused with different terms');
      return existing.receipt;
    }
    const receipt = Object.freeze({reference: key});
    this.#records.set(key, {terms: sentTerms, receipt});
    return receipt;
  }
}
