import {afterNextRender, DestroyRef, DOCUMENT, inject, signal} from '@angular/core';

/** Match a browser media query after the initial (possibly hydrated) render. */
export function injectMediaQuery(query: string) {
  const document = inject(DOCUMENT);
  const destroyRef = inject(DestroyRef);
  const matches = signal(false);
  afterNextRender(() => {
    const media = document.defaultView?.matchMedia?.(query);
    if (!media) return;
    const update = () => matches.set(media.matches);
    update();
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', update);
      destroyRef.onDestroy(() => media.removeEventListener('change', update));
    } else {
      media.addListener(update);
      destroyRef.onDestroy(() => media.removeListener(update));
    }
  });
  return matches.asReadonly();
}
