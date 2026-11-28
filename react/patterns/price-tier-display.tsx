import React from 'react';
export interface PriceTier { minQuantity: number; unitPrice: number }
export interface PriceTierDisplayProps {
  tiers: readonly PriceTier[]; unitName?: string; limit?: number; formatPrice?: (value: number) => string;
}
const number = new Intl.NumberFormat('fa-IR');
export function PriceTierDisplay({tiers, unitName, limit = 2, formatPrice = number.format}: PriceTierDisplayProps) {
  if (!tiers.length) return null;
  const visible = tiers.slice(0, Math.max(0, limit));
  return <section className="baft-pattern-tiers" dir="rtl"><strong>فروش پلکانی</strong><dl>
    {visible.map(t => <div key={t.minQuantity}><dt>از {number.format(t.minQuantity)} {unitName || 'واحد'}</dt><dd>{formatPrice(t.unitPrice)}</dd></div>)}
  </dl>{visible.length < tiers.length && <small>{number.format(tiers.length-visible.length)} قیمت دیگر در جزئیات محصول</small>}</section>;
}
