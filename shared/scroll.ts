/** Track horizontal overflow for a scroll region and its content. */
export function observeScrollOverflow(element: HTMLElement, changed: (scrollable: boolean) => void) {
  const update = () => changed(element.scrollWidth > element.clientWidth + 1);
  const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(update);
  observer?.observe(element);
  if (element.firstElementChild) observer?.observe(element.firstElementChild);
  const view = element.ownerDocument.defaultView;
  if (!observer) view?.addEventListener('resize', update);
  update();
  return () => { observer?.disconnect(); if (!observer) view?.removeEventListener('resize', update); };
}
