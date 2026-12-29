import {searchMatcher} from '../search-text';

/** Normalized, permission-filtered rows supplied by the host. Prices are display text, never storage units. */
export interface PublicProduct {
  id: number | string; name: string; vendorKey: string; vendorName: string;
  code?: string | null; categoryId?: number | string | null; categoryName?: string | null;
  unitName?: string | null; imageUrl?: string; priceLabel?: string; canViewPrice?: boolean;
}
export function catalogView<T extends PublicProduct>(products: readonly T[], vendor: string | null, supplierSearch: string, search: string) {
  const suppliers = new Map<string,{key:string; name:string; count:number}>();
  const groups = new Map<string | number | null,{key:string | number | null; name:string; products:T[]}>();
  const matchesProduct = searchMatcher(search), matchesSupplier = searchMatcher(supplierSearch);
  for (const p of products) {
    const supplier = suppliers.get(p.vendorKey) || {key:p.vendorKey,name:p.vendorName,count:0};
    supplier.count++; suppliers.set(p.vendorKey,supplier);
    if (p.vendorKey !== vendor || ![p.name,p.code,p.categoryName,p.unitName].some(matchesProduct)) continue;
    const key = p.categoryId ?? p.categoryName ?? null;
    const group = groups.get(key) || {key,name:p.categoryName || 'بدون دسته‌بندی',products:[] as T[]};
    group.products.push(p); groups.set(key,group);
  }
  return {supplier: vendor === null ? undefined : suppliers.get(vendor), groups:[...groups.values()],
    suppliers:[...suppliers.values()].filter(s => matchesSupplier(s.name)).sort((a,b) => a.name.localeCompare(b.name,'fa'))};
}
