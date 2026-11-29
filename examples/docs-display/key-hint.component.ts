import {Component} from '@angular/core';
import {BaftKeyHintComponent} from '../../angular';

// Load styles/tokens.css and styles/indicators.css globally in the host application.
@Component({
  selector: 'app-docs-key-hint-demo',
  standalone: true,
  imports: [BaftKeyHintComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="key-hint">
      <p>این راهنما کلیدهای کار با سفارش‌ها را نشان می‌دهد. فشردن آن‌ها در این نمونه فرمانی اجرا نمی‌کند.</p>
      <ul style="display: grid; gap: var(--ui-space-2); padding-inline-start: var(--ui-space-6)">
        @for (shortcut of shortcuts; track shortcut.label) {
          <li><baft-key-hint [label]="shortcut.label" [keys]="shortcut.keys" /></li>
        }
      </ul>
    </div>
  `,
})
export class KeyHintDemoComponent {
  readonly shortcuts = [
    {label: 'ذخیرهٔ پیش‌نویس سفارش', keys: ['Ctrl', 'S']},
    {label: 'جست‌وجو در سفارش‌ها و محموله‌های بایگانی‌شده', keys: ['Ctrl', 'Shift', 'F']},
    {label: 'بستن پنجرهٔ جست‌وجو', keys: ['Esc']},
  ];
}
