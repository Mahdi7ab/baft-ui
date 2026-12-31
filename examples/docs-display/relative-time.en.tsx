import {BaftRelativeTime} from '../../react';
import '../../styles/tokens.css';
import '../../styles/accessibility.css';
import '../../styles/text-display.css';

export function RelativeTimeDemo() {
  return <div lang="en" dir="ltr" data-example="relative-time">
    <BaftRelativeTime value="2026-04-06T09:00:00Z" now={Date.UTC(2026, 3, 6, 9, 5)} locale="en" timeZone="Asia/Tehran" showAbsolute/>
  </div>;
}
