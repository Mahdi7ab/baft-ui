import { computed, createVNode, defineComponent, h, nextTick, ref, shallowRef, type PropType, type VNodeProps, type AllowedComponentProps } from 'vue';
import { catalogView, type PublicProduct } from './catalog';
import { ModalFrame } from './dialog';
import { feedbackLabels, type FeedbackLocale } from '../../shared/feedback/pattern-labels';

export interface SelectPublicProductDialogProps<T extends PublicProduct = PublicProduct> {
  products: readonly T[];
  title?: string;
  locale?: FeedbackLocale;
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
    const locale = props.locale ?? 'fa';
    const l = feedbackLabels(locale);
    return createVNode(ModalFrame, { title: props.title ?? l.productTitle, lang: locale, onDismiss: () => props.onDismiss() }, {
      default: () => [
        h('button', { type: 'button', onClick: () => props.onDismiss() }, l.close),
        props.errorMessage ? h('p', { role: 'alert' }, [props.errorMessage,
          props.onRetry ? h('button', { type: 'button', disabled: props.isLoading, onClick: () => props.onRetry?.() }, l.retry) : null,
        ]) : null,
        props.isLoading ? h('p', { role: 'status' }, l.loading) : null,
        props.isLoading && !props.products.length ? null : supplier ? [
          h('button', { type: 'button', onClick: () => switchVendor(null) }, l.back),
          h('h3', supplier.name),
          search(l.productSearch, productSearch, 'product-search'),
          groups.length ? null : h('p', { role: 'status' }, l.noProducts),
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
          h('h3', l.chooseSupplier),
          search(l.supplierSearch, supplierSearch, 'supplier-search'),
          h('div', { class: 'baft-catalog-list' }, suppliers.map(entry => h('button', {
            key: entry.key, type: 'button', onClick: () => switchVendor(entry.key),
          }, `${entry.name} (${entry.count})`))),
          suppliers.length ? null : h('p', { role: 'status' }, l.noSuppliers),
        ],
        h('footer', [
          h('small', `${props.products.length} ${l.loaded}${props.hasMore ? ` · ${l.incomplete}` : ''}`),
          props.hasMore && !props.errorMessage ? h('button', {
            type: 'button', disabled: props.isLoading || !props.onLoadMore, onClick: () => props.onLoadMore?.(),
          }, l.loadMore) : null,
        ]),
      ],
    });
  };
}

const ProductPicker = defineComponent({
  name: 'SelectPublicProductDialog',
  props: {
    products: {type: Array as PropType<readonly PublicProduct[]>, required: true}, title: String,
    locale: {type: String as PropType<FeedbackLocale>, default: 'fa'}, isLoading: Boolean, hasMore: Boolean, errorMessage: String,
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
