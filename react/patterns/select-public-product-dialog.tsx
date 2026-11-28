import React, { useState } from 'react';
import { DialogFrame } from './dialog-frame';
import { catalogView, type PublicProduct } from './catalog';
export type { PublicProduct } from './catalog';
export interface SelectPublicProductDialogProps<T extends PublicProduct> {
  products: readonly T[]; title?: string; isLoading?: boolean; hasMore?: boolean; errorMessage?: string;
  onSelect: (product:T) => void; onDismiss: () => void; onLoadMore?: () => void; onRetry?: () => void;
}
export function SelectPublicProductDialog<T extends PublicProduct>({products,title='انتخاب محصول',isLoading,hasMore,errorMessage,onSelect,onDismiss,onLoadMore,onRetry}: SelectPublicProductDialogProps<T>) {
  const [vendor,setVendor] = useState<string|null>(null);
  const [supplierSearch,setSupplierSearch] = useState('');
  const [search,setSearch] = useState('');
  const {supplier,suppliers,groups} = catalogView(products,vendor,supplierSearch,search);
  return <DialogFrame title={title} onDismiss={onDismiss}>
    <button type="button" onClick={onDismiss}>بستن</button>
    {errorMessage && <p role="alert">{errorMessage} {onRetry && <button type="button" disabled={isLoading} onClick={onRetry}>تلاش دوباره</button>}</p>}
    {isLoading && <p role="status">در حال دریافت محصولات…</p>}
    {(!isLoading || products.length > 0) && (supplier ? <>
      <button type="button" onClick={() => setVendor(null)}>بازگشت به تأمین‌کنندگان</button><h3>{supplier.name}</h3>
      <label>جست‌وجوی محصول <input type="search" value={search} onChange={e => setSearch(e.target.value)}/></label>
      {!groups.length && <p role="status">محصولی پیدا نشد.</p>}
      {groups.map(g => <section key={`${typeof g.key}:${g.key}`}><h4>{g.name} ({g.products.length})</h4><div className="baft-catalog-list">
        {g.products.map(p => <button key={p.id} type="button" onClick={() => onSelect(p)}>
          {p.imageUrl && <img src={p.imageUrl} alt=""/>}<strong>{p.name}</strong> <bdi>{p.code}</bdi> {p.unitName} {p.canViewPrice !== false && p.priceLabel}
        </button>)}</div></section>)}
    </> : <><h3>ابتدا تأمین‌کننده را انتخاب کنید</h3><label>جست‌وجوی تأمین‌کننده <input type="search" value={supplierSearch} onChange={e => setSupplierSearch(e.target.value)}/></label>
      <div className="baft-catalog-list">{suppliers.map(s => <button type="button" key={s.key} onClick={() => {setVendor(s.key); setSearch('');}}>{s.name} ({s.count})</button>)}</div>
      {!suppliers.length && <p role="status">تأمین‌کننده‌ای پیدا نشد.</p>}</>)}
    <footer><small>{products.length} محصول دریافت‌شده {hasMore && '· جستجو و شمارش هنوز کامل نیست'}</small>
      {hasMore && !errorMessage && <button type="button" disabled={isLoading || !onLoadMore} onClick={onLoadMore}>دریافت محصولات بیشتر</button>}</footer>
  </DialogFrame>;
}
