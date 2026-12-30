/** Keep an open navigation panel reachable at viewport edges. */
export function observeNavigationPanel(root: HTMLElement): () => void {
  const view = root.ownerDocument.defaultView;
  if (!view) return () => {};
  let frame = 0;
  let observed: HTMLElement | null = null;
  const resize = typeof view.ResizeObserver === 'function' ? new view.ResizeObserver(schedule) : undefined;
  const clear = (panel: HTMLElement | null) => {
    if (!panel) return;
    delete panel.dataset.bfPositioned;
    for (const name of ['x', 'y', 'available-height', 'available-width']) panel.style.removeProperty(`--bf-nav-${name}`);
  };
  function schedule() {
    if (!frame) frame = view!.requestAnimationFrame(() => { frame = 0; update(); });
  }
  function update() {
    const panel = root.querySelector<HTMLElement>(':scope > .ui-nav-panel');
    if (panel !== observed) {
      if (observed) { resize?.unobserve(observed); clear(observed); }
      observed = panel;
      if (panel) resize?.observe(panel);
    }
    const anchor = root.querySelector<HTMLElement>(':scope > summary, :scope > .ui-nav-row, :scope > button');
    // Narrow layouts deliberately keep the panel in document flow.
    if (!panel || !anchor || (root.tagName === 'DETAILS' && !(root as HTMLDetailsElement).open) ||
        !panel.getClientRects().length || view!.matchMedia('(max-width: 48rem)').matches ||
        view!.getComputedStyle(panel).position !== 'absolute') {
      clear(panel); return;
    }
    const viewport = view!.visualViewport;
    const left = viewport?.offsetLeft ?? 0, top = viewport?.offsetTop ?? 0;
    const width = viewport?.width ?? root.ownerDocument.documentElement.clientWidth;
    const height = viewport?.height ?? root.ownerDocument.documentElement.clientHeight;
    const margin = 8, gap = 4;
    panel.style.setProperty('--bf-nav-available-width', `${Math.max(1, width - margin * 2)}px`);
    panel.dataset.bfPositioned = '';
    const target = anchor.getBoundingClientRect(), box = panel.getBoundingClientRect(), origin = root.getBoundingClientRect();
    const rtl = view!.getComputedStyle(root).direction === 'rtl';
    const start = rtl ? target.right - box.width : target.left;
    const end = rtl ? target.left : target.right - box.width;
    const minX = left + margin, maxX = left + width - margin - box.width;
    const fits = (x: number) => x >= minX && x <= maxX;
    const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, Math.max(min, max)));
    const x = fits(start) ? start : fits(end) ? end : clamp(start, minX, maxX);
    const room = {top: target.top - top - margin - gap, bottom: top + height - margin - target.bottom - gap};
    const preferred = root.classList.contains('ui-nav-guide') ? 'top' : 'bottom';
    const other = preferred === 'top' ? 'bottom' : 'top';
    const naturalHeight = panel.scrollHeight + panel.offsetHeight - panel.clientHeight;
    const side = room[preferred] < naturalHeight && room[other] > room[preferred] ? other : preferred;
    const available = room[side] >= Math.min(80, height - margin * 2) ? room[side] : height - margin * 2;
    panel.style.setProperty('--bf-nav-available-height', `${Math.max(1, available)}px`);
    const panelHeight = panel.getBoundingClientRect().height;
    const y = clamp(side === 'top' ? target.top - gap - panelHeight : target.bottom + gap,
      top + margin, top + height - margin - panelHeight);
    panel.style.setProperty('--bf-nav-x', `${x - origin.left - root.clientLeft + root.scrollLeft}px`);
    panel.style.setProperty('--bf-nav-y', `${y - origin.top - root.clientTop + root.scrollTop}px`);
  }
  const changes = new view.MutationObserver(schedule);
  changes.observe(root, {subtree: true, childList: true, attributes: true, attributeFilter: ['open', 'hidden']});
  resize?.observe(root);
  view.addEventListener('resize', schedule);
  view.addEventListener('scroll', schedule, true);
  view.visualViewport?.addEventListener('resize', schedule);
  view.visualViewport?.addEventListener('scroll', schedule);
  update();
  return () => {
    changes.disconnect(); resize?.disconnect();
    if (frame) view.cancelAnimationFrame(frame);
    view.removeEventListener('resize', schedule);
    view.removeEventListener('scroll', schedule, true);
    view.visualViewport?.removeEventListener('resize', schedule);
    view.visualViewport?.removeEventListener('scroll', schedule);
    clear(observed);
  };
}
