import {defineComponent, h, ref, type PropType} from 'vue';
import {carouselIndex, carouselKey, carouselLabels, carouselMove, type BaftCarouselSlide, type CarouselMove} from '../shared/carousel';
export type {BaftCarouselSlide} from '../shared/carousel';

export const BaftCarousel = defineComponent({
  name: 'BaftCarousel',
  props: {label: {type: String, required: true}, slides: {type: Array as PropType<readonly BaftCarouselSlide[]>, required: true},
    modelValue: Number, defaultIndex: {type: Number, default: 0}, loop: Boolean, locale: {type: String, default: 'fa'}},
  emits: {'update:modelValue': (_index: number) => true},
  setup(p, {emit}) {
    const local = ref(p.defaultIndex);
    const failed = ref(new Set<string>());
    function move(action: CarouselMove) {
      const current = carouselIndex(p.modelValue ?? local.value, p.slides.length);
      const next = carouselMove(current, p.slides.length, action, p.loop);
      if (next === current) return;
      if (p.modelValue === undefined) local.value = next;
      emit('update:modelValue', next);
    }
    return () => {
      const current = carouselIndex(p.modelValue ?? local.value, p.slides.length), slide = p.slides[current], t = carouselLabels(p.locale);
      return h('section', {class: 'bf-carousel', lang: p.locale, 'aria-label': p.label, 'aria-roledescription': t.carousel}, slide ? [
        h('div', {class: 'bf-carousel__slide', role: 'group', 'aria-roledescription': t.slide, 'aria-label': t.position(current + 1, p.slides.length)}, [
          slide.image ? failed.value.has(slide.image.src)
            ? h('p', {class: 'bf-carousel__image-error'}, t.failed + (slide.image.alt ? ` · ${slide.image.alt}` : ''))
            : h('img', {class: 'bf-carousel__image', src: slide.image.src, alt: slide.image.alt,
              onError: () => {failed.value = new Set(failed.value).add(slide.image!.src);}}) : null,
          h('div', {class: 'bf-carousel__content'}, [h('h3', slide.title), slide.description ? h('p', slide.description) : null]),
        ]),
        p.slides.length > 1 ? h('nav', {class: 'bf-carousel__nav', 'aria-label': t.navigation, onKeydown(event: KeyboardEvent) {
          if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          const action = carouselKey(event.key, getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl');
          if (action) { event.preventDefault(); move(action); }
        }}, [
          h('button', {type: 'button', 'aria-disabled': !p.loop && current === 0 || undefined, onClick: () => move('previous')}, t.previous),
          h('span', {class: 'bf-carousel__count', 'aria-hidden': 'true'}, t.count(current + 1, p.slides.length)),
          h('button', {type: 'button', 'aria-disabled': !p.loop && current === p.slides.length - 1 || undefined, onClick: () => move('next')}, t.next),
        ]) : null,
        h('span', {class: 'bf-carousel__status', role: 'status', 'aria-atomic': 'true'}, `${t.position(current + 1, p.slides.length)}. ${slide.title}`),
      ] : [h('p', {class: 'bf-carousel__empty'}, t.empty)]);
    };
  },
});
