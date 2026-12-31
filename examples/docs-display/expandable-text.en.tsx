import {BaftExpandableText} from '../../react';
import '../../styles/tokens.css';
import '../../styles/accessibility.css';
import '../../styles/text-display.css';

export function ExpandableTextDemo() {
  return <div lang="en" dir="ltr" data-example="expandable-text">
    <BaftExpandableText text="The order is ready for pickup. The courier can collect the packages from the central warehouse entrance." maxWords={8} locale="en"/>
  </div>;
}
