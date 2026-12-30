import {Component, signal} from '@angular/core';
import {BaftPopoverComponent} from '../../angular';

// Load styles/tokens.css and styles/popover.css globally.
@Component({
  selector: 'app-popover-demo', standalone: true, imports: [BaftPopoverComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: `<baft-popover panelId="shipping-information" triggerLabel="اطلاعات ارسال" title="بازهٔ تحویل" locale="fa">
    <p>تحویل از ساعت ۹ تا ۱۲ انجام می‌شود.</p>
    <button type="button" class="bf-popover__close" (click)="reviewed.set(true)">علامت‌گذاری به‌عنوان بررسی‌شده</button>
    @if (reviewed()) { <p role="status">بررسی شد.</p> }
  </baft-popover>`,
})
export class PopoverDemo {
  readonly reviewed = signal(false);
}
