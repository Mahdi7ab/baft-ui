import {normalizeDigits, validateIran} from '../validation/iran';

export interface InquiryDetails {
  readonly national: string;
  readonly mobile: string;
}

/** Validate before stripping formatting; otherwise invalid text could turn into a match. */
export function canonicalInquiryMobile(raw: string): string | null {
  const text = normalizeDigits(raw).trim();
  if (!validateIran('mobile', text)) return null;
  return text.replace(/[\p{Zs}-]/gu, '').replace(/^(?:\+98|0098)/, '0');
}

export type InquiryProvider = (details: InquiryDetails, attempt: number) => Promise<'verified' | 'not-found'>;
export type InquiryState =
  | {readonly status: 'idle'}
  | {readonly status: 'pending' | 'verified' | 'not-found' | 'unavailable'; readonly attempt: number};

/** One active profile at a time. Reset invalidates work without needing provider cancellation. */
export class CustomerInquiry {
  private generation = 0;
  private current: InquiryState = {status: 'idle'};

  constructor(private readonly provider: InquiryProvider, private readonly publish: (state: InquiryState) => void) {}

  reset(): void {
    this.generation++;
    this.set({status: 'idle'});
  }

  async run(details: InquiryDetails, onVerified: () => void): Promise<void> {
    const previous = this.current;
    if (previous.status !== 'idle' && previous.status !== 'unavailable') return;
    const attempt = previous.status === 'unavailable' ? previous.attempt + 1 : 1;
    const generation = ++this.generation;
    this.set({status: 'pending', attempt});
    let status: 'verified' | 'not-found' | 'unavailable';
    try {
      status = await this.provider(details, attempt);
    } catch {
      status = 'unavailable';
    }
    if (generation !== this.generation) return;
    if (status === 'verified') onVerified();
    this.set({status, attempt});
  }

  private set(state: InquiryState): void {
    this.current = state;
    this.publish(state);
  }
}

/** Synthetic, checksum-valid demo inputs only. Nothing here contacts an external service. */
export const inquiryFixtures = {
  verified: {national: '1000000001', mobile: '09000000001'},
  retry: {national: '1000000011', mobile: '09000000002'},
  notFound: {national: '1000000028', mobile: '09000000003'},
} as const satisfies Record<string, InquiryDetails>;

export function createDemoInquiryProvider(wait: () => Promise<void> = () => new Promise(resolve => setTimeout(resolve, 450))): InquiryProvider {
  return async (details, attempt) => {
    await wait();
    const matches = (fixture: InquiryDetails) => details.national === fixture.national && details.mobile === fixture.mobile;
    if (matches(inquiryFixtures.retry) && attempt === 1) throw new Error('Demo inquiry temporarily unavailable');
    return matches(inquiryFixtures.verified) || matches(inquiryFixtures.retry) ? 'verified' : 'not-found';
  };
}
