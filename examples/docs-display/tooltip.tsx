import {BaftTooltip} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function TooltipDemo() {
  return <div lang="fa" dir="rtl" data-example="tooltip">{<BaftTooltip label="دربارهٔ زمان تحویل" text="زمان تقریبی رسیدن به مقصد."/>}</div>;
}
