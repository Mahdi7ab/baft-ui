import React, {useState} from 'react';
import {carouselIndex, carouselKey, carouselLabels, carouselMove, type BaftCarouselSlide, type CarouselMove} from '../shared/carousel';

export type {BaftCarouselSlide} from '../shared/carousel';
export interface BaftCarouselProps {
  label: string; slides: readonly BaftCarouselSlide[]; index?: number; defaultIndex?: number;
  onIndexChange?: (index: number) => void; loop?: boolean; locale?: string;
}

/** Manual, keyboard-operable slide navigation. */
export function BaftCarousel({label, slides, index, defaultIndex = 0, onIndexChange, loop = false, locale = 'fa'}: BaftCarouselProps) {
  const [local, setLocal] = useState(defaultIndex);
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  const current = carouselIndex(index ?? local, slides.length), slide = slides[current], t = carouselLabels(locale);
  function move(action: CarouselMove) {
    const next = carouselMove(current, slides.length, action, loop);
    if (next === current) return;
    if (index === undefined) setLocal(next);
    onIndexChange?.(next);
  }
  const atStart = !loop && current === 0, atEnd = !loop && current === slides.length - 1;
  return <section className="bf-carousel" lang={locale} aria-label={label} aria-roledescription={t.carousel}>
    {slide ? <>
      <div className="bf-carousel__slide" role="group" aria-roledescription={t.slide} aria-label={t.position(current + 1, slides.length)}>
        {slide.image && (failed.has(slide.image.src) ? <p className="bf-carousel__image-error">{t.failed}{slide.image.alt && ` · ${slide.image.alt}`}</p>
          : <img className="bf-carousel__image" src={slide.image.src} alt={slide.image.alt}
            onError={() => setFailed(old => new Set(old).add(slide.image!.src))}/>)}
        <div className="bf-carousel__content"><h3>{slide.title}</h3>{slide.description && <p>{slide.description}</p>}</div>
      </div>
      {slides.length > 1 && <nav className="bf-carousel__nav" aria-label={t.navigation} onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const action = carouselKey(event.key, getComputedStyle(event.currentTarget).direction === 'rtl');
        if (action) { event.preventDefault(); move(action); }
      }}>
        <button type="button" aria-disabled={atStart || undefined} onClick={() => move('previous')}>{t.previous}</button>
        <span className="bf-carousel__count" aria-hidden="true">{t.count(current + 1, slides.length)}</span>
        <button type="button" aria-disabled={atEnd || undefined} onClick={() => move('next')}>{t.next}</button>
      </nav>}
      <span className="bf-carousel__status" role="status" aria-atomic="true">{t.position(current + 1, slides.length)}. {slide.title}</span>
    </> : <p className="bf-carousel__empty">{t.empty}</p>}
  </section>;
}
