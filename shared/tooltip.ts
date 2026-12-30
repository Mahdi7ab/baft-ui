export type TooltipPlacement = 'top' | 'bottom';

/** Keep a visible tooltip in the viewport while its anchor moves or resizes. */
export function observeTooltip(anchor: HTMLElement, tooltip: HTMLElement, preferred: TooltipPlacement): () => void {
  const view = anchor.ownerDocument.defaultView;
  if (!view) return () => {};

  const update = () => {
    const target = anchor.getBoundingClientRect();
    const box = tooltip.getBoundingClientRect();
    const viewport = view.visualViewport;
    const left = viewport?.offsetLeft ?? 0;
    const top = viewport?.offsetTop ?? 0;
    const right = left + (viewport?.width ?? anchor.ownerDocument.documentElement.clientWidth);
    const bottom = top + (viewport?.height ?? anchor.ownerDocument.documentElement.clientHeight);
    const margin = 8, gap = 4;
    const space = {top: target.top - top - margin - gap, bottom: bottom - target.bottom - margin - gap};
    const other = preferred === 'top' ? 'bottom' : 'top';
    const side = space[preferred] < box.height && space[other] > space[preferred] ? other : preferred;
    const rtl = view.getComputedStyle(anchor).direction === 'rtl';
    const x = rtl ? target.right - box.width : target.left;
    const y = side === 'top' ? target.top - gap - box.height : target.bottom + gap;
    const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, Math.max(min, max)));
    tooltip.style.setProperty('--bf-tooltip-x', `${clamp(x, left + margin, right - margin - box.width)}px`);
    tooltip.style.setProperty('--bf-tooltip-y', `${clamp(y, top + margin, bottom - margin - box.height)}px`);
    tooltip.dataset.side = side;
    tooltip.dataset.positioned = '';
  };

  update();
  view.addEventListener('resize', update);
  view.addEventListener('scroll', update, true);
  view.visualViewport?.addEventListener('resize', update);
  view.visualViewport?.addEventListener('scroll', update);
  const observer = typeof view.ResizeObserver === 'function' ? new view.ResizeObserver(update) : undefined;
  observer?.observe(anchor);
  observer?.observe(tooltip);
  return () => {
    observer?.disconnect();
    view.removeEventListener('resize', update);
    view.removeEventListener('scroll', update, true);
    view.visualViewport?.removeEventListener('resize', update);
    view.visualViewport?.removeEventListener('scroll', update);
    delete tooltip.dataset.positioned;
    delete tooltip.dataset.side;
    tooltip.style.removeProperty('--bf-tooltip-x');
    tooltip.style.removeProperty('--bf-tooltip-y');
  };
}
