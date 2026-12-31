import {computed, defineComponent, h, onBeforeUnmount, ref, watch, type PropType, type VNode} from 'vue';
import {emptyHeadingLevel, type BaftEmptyAction} from '../shared/empty-state';
import {galleryLabels, openGalleryDialog, type BaftGalleryImage} from '../shared/image-gallery';
import {carouselIndex, carouselKey, carouselMove, type CarouselMove} from '../shared/carousel';
import {focusTab, revealTab} from '../shared/tabs';
export type {BaftEmptyAction} from '../shared/empty-state';
export type {BaftGalleryImage} from '../shared/image-gallery';

export const BaftEmptyState = defineComponent({
  name: 'BaftEmptyState',
  props: {title: {type: String, required: true}, description: String, headingLevel: Number,
    showIcon: {type: Boolean, default: true}, primary: Object as PropType<BaftEmptyAction>, secondary: Object as PropType<BaftEmptyAction>},
  emits: ['primaryAction', 'secondaryAction'],
  setup(p, {emit}) {
    return () => {
      function action(item: BaftEmptyAction | undefined, primary: boolean): VNode | null {
        if (!item?.label.trim()) return null;
        const attrs = {class: 'bf-empty-state__action', 'data-primary': primary};
        return item.href ? h('a', {...attrs, href: item.href}, item.label)
          : h('button', {...attrs, type: 'button', onClick: () => emit(primary ? 'primaryAction' : 'secondaryAction')}, item.label);
      }
      const primary = action(p.primary, true), secondary = action(p.secondary, false);
      return h('section', {class: 'bf-empty-state', 'aria-label': p.title}, [
        p.showIcon ? h('svg', {class: 'bf-empty-state__icon', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
          'stroke-width': 1.6, 'aria-hidden': 'true'}, [h('path', {d: 'M4 5h16v14H4zM4 13h5l2 3h2l2-3h5', 'stroke-linejoin': 'round'})]) : null,
        h(`h${emptyHeadingLevel(p.headingLevel)}`, {class: 'bf-empty-state__title'}, p.title),
        p.description ? h('p', p.description) : null,
        primary || secondary ? h('div', {class: 'bf-empty-state__actions'}, [primary, secondary]) : null,
      ]);
    };
  },
});

export const BaftImageGallery = defineComponent({
  name: 'BaftImageGallery',
  props: {label: {type: String, required: true}, images: {type: Array as PropType<readonly BaftGalleryImage[]>, required: true},
    locale: {type: String, default: 'fa'}, index: Number, defaultIndex: {type: Number, default: 0}, zoomable: {type: Boolean, default: true}},
  emits: {'update:index': (_index: number) => true},
  setup(p, {emit}) {
    const local = ref(p.defaultIndex), open = ref(false), failed = ref(new Set<string>());
    const dialog = ref<HTMLDialogElement | null>(null), opener = ref<HTMLButtonElement | null>(null), nav = ref<HTMLElement | null>(null), root = ref<HTMLElement | null>(null);
    const current = computed(() => carouselIndex(p.index ?? local.value, p.images.length));
    const image = computed(() => p.images[current.value]);
    let release: (() => void) | undefined;
    watch([open, dialog], () => {
      release?.(); release = undefined;
      if (open.value && dialog.value) release = openGalleryDialog(dialog.value, opener.value,
        () => nav.value?.querySelector<HTMLElement>('[aria-current=true]') ?? root.value);
    }, {flush: 'post'});
    watch([image, () => p.zoomable], () => {if (!image.value || !p.zoomable) open.value = false;});
    watch([current, nav, () => p.images.length], () => {
      const list = nav.value, item = list?.children.item(current.value) as HTMLElement | null;
      if (list && item) revealTab(list, item);
    }, {flush: 'post'});
    onBeforeUnmount(() => release?.());
    function select(next: number) {
      if (next === current.value) return;
      if (p.index === undefined) local.value = next;
      emit('update:index', next);
    }
    function move(action: CarouselMove) {select(carouselMove(current.value, p.images.length, action));}
    function fail(src: string) {failed.value = new Set(failed.value).add(src);}
    function navigate(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !nav.value) return;
      const action = carouselKey(event.key, getComputedStyle(nav.value).direction === 'rtl');
      if (!action) return;
      event.preventDefault();
      const i = Number((event.target as HTMLElement).dataset.index);
      const next = carouselMove(Number.isFinite(i) ? i : current.value, p.images.length, action);
      const button = nav.value.children.item(next) as HTMLElement | null;
      if (button) focusTab(nav.value, button);
      select(next);
    }
    return () => {
      const img = image.value, t = galleryLabels(p.locale);
      const picture = (item: BaftGalleryImage) => failed.value.has(item.src)
        ? h('span', {class: 'bf-image-gallery__failed'}, t.failed + (item.alt ? ` · ${item.alt}` : ''))
        : h('img', {src: item.src, alt: item.alt, decoding: 'async', onError: () => fail(item.src)});
      const controls = () => h('div', {class: 'bf-image-gallery__controls'}, [
        h('button', {type: 'button', 'aria-disabled': current.value === 0, onClick: () => move('previous')}, t.previous),
        h('span', {role: 'status', 'aria-atomic': 'true'}, t.position(current.value + 1, p.images.length)),
        h('button', {type: 'button', 'aria-disabled': current.value === p.images.length - 1, onClick: () => move('next')}, t.next),
      ]);
      const itemLabel = (item: BaftGalleryImage, i: number) => t.position(i + 1, p.images.length) +
        (item.caption || item.alt ? ` · ${item.caption || item.alt}` : '');
      return h('section', {ref: root, class: 'bf-image-gallery', tabindex: -1, 'aria-label': p.label, lang: p.locale}, [
        img ? h('figure', [p.zoomable && !failed.value.has(img.src)
          ? h('button', {ref: opener, class: 'bf-image-gallery__open', type: 'button', 'aria-haspopup': 'dialog',
            'aria-label': `${t.open} · ${t.position(current.value + 1, p.images.length)}${img.alt ? ` · ${img.alt}` : ''}`, onClick: () => {open.value = true;}},
            [picture(img), h('span', {class: 'bf-image-gallery__zoom-label', 'aria-hidden': 'true'}, t.open)])
          : h('div', {class: 'bf-image-gallery__picture'}, [picture(img)]), img.caption ? h('figcaption', img.caption) : null])
          : h('p', {class: 'bf-image-gallery__failed'}, t.empty),
        img && p.images.length > 1 ? controls() : null,
        img && p.images.length > 1 ? h('nav', {ref: nav, class: 'bf-image-gallery__thumbs', 'aria-label': t.navigation, onKeydown: navigate},
          p.images.map((item, i) => h('button', {key: item.id, type: 'button', 'data-index': i, 'aria-current': i === current.value ? 'true' : undefined,
            'aria-label': itemLabel(item, i), onClick: () => select(i)}, failed.value.has(item.src) ? [h('span', {'aria-hidden': 'true'}, '×')]
              : [h('img', {src: item.src, alt: '', loading: 'lazy', decoding: 'async', onError: () => fail(item.src)})]))) : null,
        open.value && img ? h('dialog', {ref: dialog, class: 'baft-pattern-dialog bf-image-gallery__dialog', 'aria-label': t.preview, 'aria-modal': 'true',
          onCancel: (event: Event) => {event.preventDefault(); open.value = false;}}, [
          h('header', [h('h2', t.preview), h('button', {type: 'button', onClick: () => {open.value = false;}}, t.close)]),
          h('figure', [picture(img), img.caption ? h('figcaption', img.caption) : null]), p.images.length > 1 ? controls() : null,
        ]) : null,
      ]);
    };
  },
});
