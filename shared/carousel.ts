export interface BaftCarouselSlide {
  /** Stable and unique within the carousel. */
  id: string;
  title: string;
  description?: string;
  image?: {src: string; alt: string};
}

export type CarouselMove = 'previous' | 'next' | 'first' | 'last';

export function carouselIndex(index: number, count: number) {
  return count > 0 && Number.isFinite(index) ? Math.min(count - 1, Math.max(0, Math.trunc(index))) : 0;
}

export function carouselMove(index: number, count: number, move: CarouselMove, loop = false) {
  if (count < 2) return 0;
  const current = carouselIndex(index, count);
  if (move === 'first') return 0;
  if (move === 'last') return count - 1;
  const next = current + (move === 'next' ? 1 : -1);
  return loop ? (next + count) % count : carouselIndex(next, count);
}

export function carouselKey(key: string, rtl: boolean): CarouselMove | null {
  if (key === 'Home') return 'first';
  if (key === 'End') return 'last';
  if (key === 'ArrowLeft') return rtl ? 'next' : 'previous';
  if (key === 'ArrowRight') return rtl ? 'previous' : 'next';
  return null;
}

export function carouselLabels(locale = 'fa') {
  return locale.toLowerCase().split('-')[0] === 'en'
    ? {carousel: 'carousel', slide: 'slide', navigation: 'Slide navigation', previous: 'Previous', next: 'Next', empty: 'No slides available', failed: 'Image could not be loaded',
      position: (n: number, total: number) => `Slide ${n} of ${total}`, count: (n: number, total: number) => `${n} / ${total}`}
    : {carousel: 'نمایش اسلاید', slide: 'اسلاید', navigation: 'پیمایش اسلایدها', previous: 'قبلی', next: 'بعدی', empty: 'اسلایدی برای نمایش وجود ندارد', failed: 'تصویر بارگذاری نشد',
      position: (n: number, total: number) => `اسلاید ${n.toLocaleString('fa-IR')} از ${total.toLocaleString('fa-IR')}`,
      count: (n: number, total: number) => `${n.toLocaleString('fa-IR')} / ${total.toLocaleString('fa-IR')}`};
}
