import {BaftTextHighlight} from '../../react';
import '../../styles/tokens.css';
import '../../styles/selection-highlights.css';

export function TextHighlightDemo() {
  return <div lang="en" dir="ltr" data-example="text-highlight">
    <BaftTextHighlight text="Order shipping status" query="shipping"/>
  </div>;
}
