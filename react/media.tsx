import React, {useLayoutEffect, useRef, useState} from 'react';
import {emptyHeadingLevel, type BaftEmptyAction} from '../shared/empty-state';
import {galleryLabels, openGalleryDialog, type BaftGalleryImage} from '../shared/image-gallery';
import {carouselIndex, carouselKey, carouselMove, type CarouselMove} from '../shared/carousel';
import {focusTab, revealTab} from '../shared/tabs';
export type {BaftEmptyAction} from '../shared/empty-state';
export type {BaftGalleryImage} from '../shared/image-gallery';

export interface BaftEmptyStateProps {
  title: string; description?: string; headingLevel?: number; showIcon?: boolean;
  primary?: BaftEmptyAction; secondary?: BaftEmptyAction;
  onPrimaryAction?: () => void; onSecondaryAction?: () => void;
}
export function BaftEmptyState({title, description, headingLevel, showIcon = true, primary, secondary,
  onPrimaryAction, onSecondaryAction}: BaftEmptyStateProps) {
  const Heading = `h${emptyHeadingLevel(headingLevel)}` as 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  const action = (item: BaftEmptyAction | undefined, primary: boolean, onClick?: () => void) => item?.label.trim() &&
    (item.href ? <a className="bf-empty-state__action" data-primary={primary} href={item.href}>{item.label}</a>
      : <button className="bf-empty-state__action" data-primary={primary} type="button" onClick={onClick}>{item.label}</button>);
  return <section className="bf-empty-state" aria-label={title}>
    {showIcon && <svg className="bf-empty-state__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 5h16v14H4zM4 13h5l2 3h2l2-3h5" strokeLinejoin="round"/>
    </svg>}
    <Heading className="bf-empty-state__title">{title}</Heading>
    {description && <p>{description}</p>}
    {(primary?.label.trim() || secondary?.label.trim()) && <div className="bf-empty-state__actions">
      {action(primary, true, onPrimaryAction)}{action(secondary, false, onSecondaryAction)}
    </div>}
  </section>;
}

export interface BaftImageGalleryProps {
  label: string; images: readonly BaftGalleryImage[]; locale?: string; index?: number; defaultIndex?: number;
  onIndexChange?: (index: number) => void; zoomable?: boolean;
}
export function BaftImageGallery({label, images, locale = 'fa', index, defaultIndex = 0, onIndexChange, zoomable = true}: BaftImageGalleryProps) {
  const [local, setLocal] = useState(defaultIndex), [open, setOpen] = useState(false);
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  const dialog = useRef<HTMLDialogElement>(null), opener = useRef<HTMLButtonElement>(null), nav = useRef<HTMLElement>(null), root = useRef<HTMLElement>(null);
  const current = carouselIndex(index ?? local, images.length), image = images[current], t = galleryLabels(locale);
  useLayoutEffect(() => {
    if (open && (!image || !zoomable)) { setOpen(false); return; }
    if (open && dialog.current) return openGalleryDialog(dialog.current, opener.current,
      () => nav.current?.querySelector<HTMLElement>('[aria-current=true]') ?? root.current);
  }, [open, !!image, zoomable]);
  useLayoutEffect(() => {
    const list = nav.current, item = list?.children.item(current) as HTMLElement | null;
    if (list && item) revealTab(list, item);
  }, [current, images.length]);
  function move(action: CarouselMove) {
    const next = carouselMove(current, images.length, action);
    if (next !== current) { if (index === undefined) setLocal(next); onIndexChange?.(next); }
  }
  function select(next: number) { if (index === undefined) setLocal(next); if (next !== current) onIndexChange?.(next); }
  function fail(src: string) { setFailed(old => new Set(old).add(src)); }
  const picture = (item: BaftGalleryImage) => failed.has(item.src) ? <span className="bf-image-gallery__failed">{t.failed}{item.alt && ` · ${item.alt}`}</span>
    : <img src={item.src} alt={item.alt} decoding="async" onError={() => fail(item.src)}/>;
  const controls = <div className="bf-image-gallery__controls">
    <button type="button" aria-disabled={current === 0} onClick={() => move('previous')}>{t.previous}</button>
    <span role="status" aria-atomic="true">{t.position(current + 1, images.length)}</span>
    <button type="button" aria-disabled={current === images.length - 1} onClick={() => move('next')}>{t.next}</button>
  </div>;
  return <section ref={root} className="bf-image-gallery" aria-label={label} lang={locale} tabIndex={-1}>
    {image ? <>
      <figure>
        {zoomable && !failed.has(image.src) ? <button ref={opener} className="bf-image-gallery__open" type="button"
          aria-label={`${t.open} · ${t.position(current + 1, images.length)}${image.alt ? ` · ${image.alt}` : ''}`} aria-haspopup="dialog" onClick={() => setOpen(true)}>
          {picture(image)}<span className="bf-image-gallery__zoom-label" aria-hidden="true">{t.open}</span></button>
          : <div className="bf-image-gallery__picture">{picture(image)}</div>}
        {image.caption && <figcaption>{image.caption}</figcaption>}
      </figure>
      {images.length > 1 && <>
        {controls}
        <nav ref={nav} className="bf-image-gallery__thumbs" aria-label={t.navigation} onKeyDown={event => {
          if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          const action = carouselKey(event.key, getComputedStyle(event.currentTarget).direction === 'rtl');
          if (!action) return;
          event.preventDefault();
          const i = Number((event.target as HTMLElement).dataset.index);
          const next = carouselMove(Number.isFinite(i) ? i : current, images.length, action);
          const button = nav.current?.children.item(next) as HTMLElement | null;
          if (nav.current && button) focusTab(nav.current, button);
          select(next);
        }}>
          {images.map((item, i) => <button key={item.id} type="button" data-index={i} aria-current={i === current ? 'true' : undefined}
            aria-label={`${t.position(i + 1, images.length)}${item.caption || item.alt ? ` · ${item.caption || item.alt}` : ''}`}
            onClick={() => select(i)}>{failed.has(item.src) ? <span aria-hidden="true">×</span> : <img src={item.src} alt="" loading="lazy" decoding="async" onError={() => fail(item.src)}/>}</button>)}
        </nav>
      </>}
      {open && <dialog ref={dialog} className="baft-pattern-dialog bf-image-gallery__dialog" aria-label={t.preview} aria-modal="true"
        onCancel={event => {event.preventDefault(); setOpen(false);}}>
        <header><h2>{t.preview}</h2><button type="button" onClick={() => setOpen(false)}>{t.close}</button></header>
        <figure>{picture(image)}{image.caption && <figcaption>{image.caption}</figcaption>}</figure>
        {images.length > 1 && controls}
      </dialog>}
    </> : <p className="bf-image-gallery__failed">{t.empty}</p>}
  </section>;
}
