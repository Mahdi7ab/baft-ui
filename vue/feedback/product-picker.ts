import { computed, defineComponent, h, nextTick, ref, shallowRef } from 'vue';
import { catalogView, type PublicProduct } from './catalog';
import { ModalFrame } from './dialog';

export interface SelectPublicProductDialogProps<T extends PublicProduct = PublicProduct> {
  products: readonly T[];
  title?: string;
  isLoading?: boolean;
  hasMore?: boolean;
  errorMessage?: string;
  onSelect: (product: T) => void;
  onDismiss: () => void;
  onLoadMore?: () => void;
  onRetry?: () => void;
}

/** The selector is local; the host supplies permission-filtered products and owns paging. */
export const SelectPublicProductDialog = defineComponent(<T extends PublicProduct>(props: SelectPublicProductDialogProps<T>) => {
  const vendor = ref<string | null>(null);
  const supplierSearch = ref('');
  const productSearch = ref('');
  const searchField = shallowRef<HTMLInputElement | null>(null);
  const view = computed(() => catalogView(props.products, vendor.value, supplierSearch.value, productSearch.value));

  function switchVendor(key: string | null) {
    vendor.value = key;
    if (key !== null) productSearch.value = '';
    void nextTick(() => searchField.value?.focus());
  }

  function search(label: string, term: typeof supplierSearch, key: string) {
    return h('label', { key }, [label, ' ', h('input', {
      ref: searchField, type: 'search', value: term.value,
      onInput: (event: Event) => { term.value = (event.currentTarget as HTMLInputElement).value; },
    })]);
  }

  return () => {
    const { supplier, suppliers, groups } = view.value;
    return h(ModalFrame, { title: props.title ?? 'انتخاب محصول', onDismiss: () => props.onDismiss() }, {
      default: () => [
        h('button', { type: 'button', onClick: () => props.onDismiss() }, 'بستن'),
        props.errorMessage ? h('p', { role: 'alert' }, [props.errorMessage,
          props.onRetry ? h('button', { type: 'button', disabled: props.isLoading, onClick: () => props.onRetry?.() }, 'تلاش دوباره') : null,
        ]) : null,
        props.isLoading ? h('p', { role: 'status' }, 'در حال دریافت محصولات…') : null,
        props.isLoading && !props.products.length ? null : supplier ? [
          h('button', { type: 'button', onClick: () => switchVendor(null) }, 'بازگشت به تأمین‌کنندگان'),
          h('h3', supplier.name),
          search('جست‌وجوی محصول', productSearch, 'product-search'),
          groups.length ? null : h('p', { role: 'status' }, 'محصولی پیدا نشد.'),
          ...groups.map(group => h('section', { key: `${typeof group.key}:${group.key}` }, [
            h('h4', `${group.name} (${group.products.length})`),
            h('div', { class: 'baft-catalog-list' }, group.products.map(product => h('button', {
              key: product.id, type: 'button', onClick: () => props.onSelect(product),
            }, [
              product.imageUrl ? h('img', { src: product.imageUrl, alt: '' }) : null,
              h('strong', product.name), product.code ? h('bdi', product.code) : null,
              product.unitName, product.canViewPrice === false ? null : product.priceLabel,
            ]))),
          ])),
        ] : [
          h('h3', 'ابتدا تأمین‌کننده را انتخاب کنید'),
          search('جست‌وجوی تأمین‌کننده', supplierSearch, 'supplier-search'),
          h('div', { class: 'baft-catalog-list' }, suppliers.map(entry => h('button', {
            key: entry.key, type: 'button', onClick: () => switchVendor(entry.key),
          }, `${entry.name} (${entry.count})`))),
          suppliers.length ? null : h('p', { role: 'status' }, 'تأمین‌کننده‌ای پیدا نشد.'),
        ],
        h('footer', [
          h('small', `${props.products.length} محصول دریافت‌شده${props.hasMore ? ' · جستجو و شمارش هنوز کامل نیست' : ''}`),
          props.hasMore && !props.errorMessage ? h('button', {
            type: 'button', disabled: props.isLoading || !props.onLoadMore, onClick: () => props.onLoadMore?.(),
          }, 'دریافت محصولات بیشتر') : null,
        ]),
      ],
    });
  };
}, {
  name: 'SelectPublicProductDialog',
  props: ['products', 'title', 'isLoading', 'hasMore', 'errorMessage', 'onSelect', 'onDismiss', 'onLoadMore', 'onRetry'],
});
