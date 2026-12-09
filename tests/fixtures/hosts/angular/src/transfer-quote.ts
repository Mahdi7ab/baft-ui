import type {ExactAmount} from '../baft/angular';

export type TransferQuote = {
  readonly from: string;
  readonly to: string;
  readonly amount: ExactAmount;
  readonly fee: ExactAmount;
  readonly total: ExactAmount;
};

const MAX_MINOR_DIGITS = 38;
const FEE_MINOR_UNITS = 125n;

function isKnownAccount(id: string): boolean {
  return id === 'everyday' || id === 'reserve';
}

export function createTransferQuote(from: string, to: string, amount: ExactAmount | null): TransferQuote | null {
  if (!isKnownAccount(from) || !isKnownAccount(to) || from === to || amount?.unit !== 'USD' || amount.scale !== 2) {
    return null;
  }
  const {minorUnits} = amount;
  if (typeof minorUnits !== 'string' || minorUnits.length === 0 || minorUnits.length > MAX_MINOR_DIGITS ||
    minorUnits.startsWith('0') || /[^0-9]/.test(minorUnits)) {
    return null;
  }

  const total = (BigInt(minorUnits) + FEE_MINOR_UNITS).toString();
  if (total.length > MAX_MINOR_DIGITS) return null;

  return {
    from,
    to,
    amount: {...amount},
    fee: {unit: 'USD', scale: 2, minorUnits: FEE_MINOR_UNITS.toString()},
    total: {unit: 'USD', scale: 2, minorUnits: total},
  };
}

export function formatTransferAmount({unit, scale, minorUnits}: ExactAmount): string {
  const sign = minorUnits.startsWith('-') ? '-' : '';
  const digits = minorUnits.slice(sign.length).padStart(scale + 1, '0');
  return scale === 0 ? `${sign}${digits} ${unit}` : `${sign}${digits.slice(0, -scale)}.${digits.slice(-scale)} ${unit}`;
}
