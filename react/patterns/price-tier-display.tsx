import React from 'react';
import {priceTierMessages, type ReportLocale} from '../../shared/patterns/report-locales';

export interface PriceTier { minQuantity: number; unitPrice: number }
export interface PriceTierDisplayProps {
  tiers: readonly PriceTier[]; unitName?: string; limit?: number; formatPrice?: (value: number) => string;
  locale?: ReportLocale;
}
export function PriceTierDisplay({tiers, unitName, limit = 2, locale = 'fa', formatPrice}: PriceTierDisplayProps) {
  if (!tiers.length) return null;
  const messages = priceTierMessages[locale];
  const price = formatPrice ?? messages.number.format;
  const visible = tiers.slice(0, Math.max(0, limit));
  return <section className="baft-pattern-tiers"><strong>{messages.title}</strong><dl>
    {visible.map(t => <div key={t.minQuantity}><dt>{messages.quantity(t.minQuantity, unitName)}</dt><dd>{price(t.unitPrice)}</dd></div>)}
  </dl>{visible.length < tiers.length && <small>{messages.more(tiers.length - visible.length)}</small>}</section>;
}
