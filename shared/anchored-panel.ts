export type PanelPlacement = 'top' | 'bottom';

/** Position a fixed panel near its anchor, keeping it inside the visual viewport. */
export function observeAnchoredPanel(anchor: HTMLElement, panel: HTMLElement, preferred: PanelPlacement,
  coordinates = {x: '--bf-panel-x', y: '--bf-panel-y'}) {
  const view = anchor.ownerDocument.defaultView;
  if (!view) return () => {};
  const update = () => {
    const viewport = view.visualViewport;
    const left = viewport?.offsetLeft ?? 0, top = viewport?.offsetTop ?? 0;
    const width = viewport?.width ?? anchor.ownerDocument.documentElement.clientWidth;
    const height = viewport?.height ?? anchor.ownerDocument.documentElement.clientHeight;
    panel.style.setProperty('--bf-panel-max-width', `${Math.max(0, width - 16)}px`);
    panel.style.setProperty('--bf-panel-max-height', `${Math.max(0, height - 16)}px`);
    const target = anchor.getBoundingClientRect(), box = panel.getBoundingClientRect();
    const right = left + width, bottom = top + height;
    const margin = 8, gap = 4;
    const space = {top: target.top - top - margin - gap, bottom: bottom - target.bottom - margin - gap};
    const other = preferred === 'top' ? 'bottom' : 'top';
    const side = space[preferred] < box.height && space[other] > space[preferred] ? other : preferred;
    const rtl = view.getComputedStyle(anchor).direction === 'rtl';
    const x = rtl ? target.right - box.width : target.left;
    const y = side === 'top' ? target.top - gap - box.height : target.bottom + gap;
    const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, Math.max(min, max)));
    panel.style.setProperty(coordinates.x, `${clamp(x, left + margin, right - margin - box.width)}px`);
    panel.style.setProperty(coordinates.y, `${clamp(y, top + margin, bottom - margin - box.height)}px`);
    panel.dataset.side = side; panel.dataset.positioned = '';
  };
  update();
  view.addEventListener('resize', update); view.addEventListener('scroll', update, true);
  view.visualViewport?.addEventListener('resize', update); view.visualViewport?.addEventListener('scroll', update);
  const observer = typeof view.ResizeObserver === 'function' ? new view.ResizeObserver(update) : undefined;
  observer?.observe(anchor); observer?.observe(panel);
  return () => {
    observer?.disconnect();
    view.removeEventListener('resize', update); view.removeEventListener('scroll', update, true);
    view.visualViewport?.removeEventListener('resize', update); view.visualViewport?.removeEventListener('scroll', update);
    delete panel.dataset.positioned; delete panel.dataset.side;
    panel.style.removeProperty(coordinates.x); panel.style.removeProperty(coordinates.y);
    panel.style.removeProperty('--bf-panel-max-width'); panel.style.removeProperty('--bf-panel-max-height');
  };
}
