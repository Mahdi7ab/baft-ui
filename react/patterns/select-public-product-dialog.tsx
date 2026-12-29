import React, { useLayoutEffect, useRef, useState } from 'react';
import { DialogFrame } from './dialog-frame';
import { catalogView, type PublicProduct } from './catalog';
import { feedbackLabels, type FeedbackLocale } from '../../shared/feedback/pattern-labels';
export type { PublicProduct } from './catalog';
export interface SelectPublicProductDialogProps<T extends PublicProduct> {
  products: readonly T[]; title?: string; locale?: FeedbackLocale; isLoading?: boolean; hasMore?: boolean; errorMessage?: string;
  onSelect: (product:T) => void; onDismiss: () => void; onLoadMore?: () => void; onRetry?: () => void;
}
export function SelectPublicProductDialog<T extends PublicProduct>({products,title,locale='fa',isLoading,hasMore,errorMessage,onSelect,onDismiss,onLoadMore,onRetry}: SelectPublicProductDialogProps<T>) {
  const labels = feedbackLabels(locale);
  const [vendor,setVendor] = useState<string|null>(null);
  const [supplierSearch,setSupplierSearch] = useState('');
  const [search,setSearch] = useState('');
  const searchField = useRef<HTMLInputElement>(null);
  const focusSearch = useRef(false);
  useLayoutEffect(() => {
    if (focusSearch.current) {
      searchField.current?.focus();
      focusSearch.current = false;
    }
  }, [vendor]);
  function switchVendor(key: string | null) {
    focusSearch.current = true;
    setVendor(key);
    if (key !== null) setSearch('');
  }
  const {supplier,suppliers,groups} = catalogView(products,vendor,supplierSearch,search);
  return <DialogFrame title={title ?? labels.productTitle} lang={locale} onDismiss={onDismiss}>
    <button type="button" onClick={onDismiss}>{labels.close}</button>
    {errorMessage && <p role="alert">{errorMessage} {onRetry && <button type="button" disabled={isLoading} onClick={onRetry}>{labels.retry}</button>}</p>}
    {isLoading && <p role="status">{labels.loading}</p>}
    {(!isLoading || products.length > 0) && (supplier ? <>
      <button type="button" onClick={() => switchVendor(null)}>{labels.back}</button><h3>{supplier.name}</h3>
      <label>{labels.productSearch} <input ref={searchField} type="search" value={search} onChange={e => setSearch(e.target.value)}/></label>
      {!groups.length && <p role="status">{labels.noProducts}</p>}
      {groups.map(g => <section key={`${typeof g.key}:${g.key}`}><h4>{g.name} ({g.products.length})</h4><div className="baft-catalog-list">
        {g.products.map(p => <button key={p.id} type="button" onClick={() => onSelect(p)}>
          {p.imageUrl && <img src={p.imageUrl} alt=""/>}<strong>{p.name}</strong> <bdi>{p.code}</bdi> {p.unitName} {p.canViewPrice !== false && p.priceLabel}
        </button>)}</div></section>)}
    </> : <><h3>{labels.chooseSupplier}</h3><label>{labels.supplierSearch} <input ref={searchField} type="search" value={supplierSearch} onChange={e => setSupplierSearch(e.target.value)}/></label>
      <div className="baft-catalog-list">{suppliers.map(s => <button type="button" key={s.key} onClick={() => switchVendor(s.key)}>{s.name} ({s.count})</button>)}</div>
      {!suppliers.length && <p role="status">{labels.noSuppliers}</p>}</>)}
    <footer><small>{products.length} {labels.loaded} {hasMore && `· ${labels.incomplete}`}</small>
      {hasMore && !errorMessage && <button type="button" disabled={isLoading || !onLoadMore} onClick={onLoadMore}>{labels.loadMore}</button>}</footer>
  </DialogFrame>;
}
