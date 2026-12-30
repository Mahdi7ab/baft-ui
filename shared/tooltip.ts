import {observeAnchoredPanel, type PanelPlacement} from './anchored-panel';
export type TooltipPlacement = PanelPlacement;

/** Keep a visible tooltip in the viewport while its anchor moves or resizes. */
export function observeTooltip(anchor: HTMLElement, tooltip: HTMLElement, preferred: TooltipPlacement) {
  return observeAnchoredPanel(anchor, tooltip, preferred, {x: '--bf-tooltip-x', y: '--bf-tooltip-y'});
}
