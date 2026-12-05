import React, {useId} from 'react';
import { DialogFrame } from './dialog-frame';
export interface PriceWarning { id: number | string; name: string; oldPrice: string; newPrice: string; increasePercent: number }
export interface CodeChange { productId: number | string; productName: string; oldCode?: string | null; newCode: string }
export interface ConfirmDialogData {
  title: string; message: string; confirmLabel?: string; cancelLabel?: string; thresholdPercent?: number;
  priceWarnings?: readonly PriceWarning[]; codeChanges?: readonly CodeChange[];
}
export function ConfirmDialog({data, onResult}: {data: ConfirmDialogData; onResult: (confirmed: boolean) => void}) {
  const messageId = useId();
  return <DialogFrame title={data.title} describedBy={messageId} onDismiss={() => onResult(false)}>
    <p id={messageId}>{data.message}</p>
    {data.thresholdPercent != null && <p>آستانهٔ هشدار افزایش قیمت: {data.thresholdPercent}٪</p>}
    {!!data.codeChanges?.length && <table><caption>تغییر کد محصولات</caption><thead><tr><th>محصول</th><th>کد قبلی</th><th>کد جدید</th></tr></thead>
      <tbody>{data.codeChanges.map(c => <tr key={c.productId}><th>{c.productName}</th><td><bdi>{c.oldCode || 'بدون کد'}</bdi></td><td><bdi>{c.newCode}</bdi></td></tr>)}</tbody></table>}
    {!!data.priceWarnings?.length && <table><caption>هشدارهای افزایش قیمت</caption><thead><tr><th>محصول</th><th>قیمت قبلی</th><th>قیمت جدید</th><th>افزایش</th></tr></thead>
      <tbody>{data.priceWarnings.map(w => <tr key={w.id}><th>{w.name}</th><td>{w.oldPrice}</td><td>{w.newPrice}</td><td>{w.increasePercent.toLocaleString('fa-IR')}٪</td></tr>)}</tbody></table>}
    <footer><button type="button" onClick={() => onResult(false)}>{data.cancelLabel || 'انصراف'}</button>
      <button type="button" className="danger" onClick={() => onResult(true)}>{data.confirmLabel || 'حذف شود'}</button></footer>
  </DialogFrame>;
}
