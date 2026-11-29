import { computed, createVNode, defineComponent, h, nextTick, ref, shallowRef, type PropType, type VNodeProps, type AllowedComponentProps } from 'vue';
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
function setupProductPicker<T extends PublicProduct>(props: SelectPublicProductDialogProps<T>) {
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
    return createVNode(ModalFrame, { title: props.title ?? 'انتخاب محصول', onDismiss: () => props.onDismiss() }, {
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
}

const ProductPicker = defineComponent({
  name: 'SelectPublicProductDialog',
  props: {
    products: {type: Array as PropType<readonly PublicProduct[]>, required: true}, title: String, isLoading: Boolean, hasMore: Boolean, errorMessage: String,
    onSelect: {type: Function as PropType<(product: PublicProduct) => void>, required: true},
    onDismiss: {type: Function as PropType<() => void>, required: true},
    onLoadMore: Function as PropType<() => void>, onRetry: Function as PropType<() => void>,
  },
  // Vue 3.2.0 omits on-prefixed functions from inferred setup props.
  setup: props => setupProductPicker(props as unknown as SelectPublicProductDialogProps),
});
export const SelectPublicProductDialog = ProductPicker as unknown as {
  new<T extends PublicProduct>(props: SelectPublicProductDialogProps<T> & VNodeProps & AllowedComponentProps):
    Omit<InstanceType<typeof ProductPicker>, '$props'> & {$props: SelectPublicProductDialogProps<T> & VNodeProps & AllowedComponentProps};
};
