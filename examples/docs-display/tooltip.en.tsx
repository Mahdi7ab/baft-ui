import {BaftTooltip} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function TooltipDemo() {
  return <div lang="en" dir="ltr" data-example="tooltip">{<BaftTooltip label="About delivery time" text="Estimated arrival at the destination."/>}</div>;
}
