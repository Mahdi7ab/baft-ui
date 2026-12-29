import React, {useId} from 'react';
import { DialogFrame } from './dialog-frame';
import { feedbackLabels, feedbackNumber, type FeedbackLocale } from '../../shared/feedback/pattern-labels';
export interface PriceWarning { id: number | string; name: string; oldPrice: string; newPrice: string; increasePercent: number }
export interface CodeChange { productId: number | string; productName: string; oldCode?: string | null; newCode: string }
export interface ConfirmDialogData {
  title: string; message: string; confirmLabel?: string; cancelLabel?: string; thresholdPercent?: number;
  priceWarnings?: readonly PriceWarning[]; codeChanges?: readonly CodeChange[];
}
export function ConfirmDialog({data, locale='fa', onResult}: {data: ConfirmDialogData; locale?: FeedbackLocale; onResult: (confirmed: boolean) => void}) {
  const messageId = useId();
  const l = feedbackLabels(locale);
  return <DialogFrame title={data.title} lang={locale} describedBy={messageId} onDismiss={() => onResult(false)}>
    <p id={messageId}>{data.message}</p>
    {data.thresholdPercent != null && <p>{l.threshold}: {feedbackNumber(data.thresholdPercent, locale)}{l.percent}</p>}
    {!!data.codeChanges?.length && <table><caption>{l.codeChanges}</caption><thead><tr><th scope="col">{l.product}</th><th scope="col">{l.oldCode}</th><th scope="col">{l.newCode}</th></tr></thead>
      <tbody>{data.codeChanges.map(c => <tr key={c.productId}><th scope="row">{c.productName}</th><td><bdi>{c.oldCode || l.noCode}</bdi></td><td><bdi>{c.newCode}</bdi></td></tr>)}</tbody></table>}
    {!!data.priceWarnings?.length && <table><caption>{l.priceWarnings}</caption><thead><tr><th scope="col">{l.product}</th><th scope="col">{l.oldPrice}</th><th scope="col">{l.newPrice}</th><th scope="col">{l.increase}</th></tr></thead>
      <tbody>{data.priceWarnings.map(w => <tr key={w.id}><th scope="row">{w.name}</th><td>{w.oldPrice}</td><td>{w.newPrice}</td><td>{feedbackNumber(w.increasePercent, locale)}{l.percent}</td></tr>)}</tbody></table>}
    <footer><button type="button" onClick={() => onResult(false)}>{data.cancelLabel || l.cancel}</button>
      <button type="button" className="danger" onClick={() => onResult(true)}>{data.confirmLabel || l.confirm}</button></footer>
  </DialogFrame>;
}
