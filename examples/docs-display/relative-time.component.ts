import {Component} from '@angular/core';
import {BaftRelativeTimeComponent} from '../../angular';

// Load styles/tokens.css, styles/accessibility.css and styles/text-display.css globally.
@Component({
  selector: 'app-docs-relative-time-demo', standalone: true, imports: [BaftRelativeTimeComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="relative-time">
      <baft-relative-time value="2026-04-06T09:00:00Z" [now]="now" timeZone="Asia/Tehran" [showAbsolute]="true"/>
    </div>
  `,
})
export class RelativeTimeDemo {
  readonly now = Date.UTC(2026, 3, 6, 9, 5);
}
