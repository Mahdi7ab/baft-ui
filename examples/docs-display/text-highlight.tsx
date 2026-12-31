import {BaftTextHighlight} from '../../react';
import '../../styles/tokens.css';
import '../../styles/selection-highlights.css';

export function TextHighlightDemo() {
  return <div lang="fa" dir="rtl" data-example="text-highlight">
    <BaftTextHighlight text="وضعیت ارسال سفارش" query="ارسال"/>
  </div>;
}
