import {Component} from '@angular/core';
import {BaftExpandableTextComponent} from '../../angular';

// Load styles/tokens.css, styles/accessibility.css and styles/text-display.css globally.
@Component({
  selector: 'app-docs-expandable-text-demo', standalone: true, imports: [BaftExpandableTextComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="expandable-text">
      <baft-expandable-text text="سفارش برای تحویل آماده است. پیک می‌تواند بسته‌ها را از ورودی انبار مرکزی دریافت کند." [maxWords]="8"/>
    </div>
  `,
})
export class ExpandableTextDemo {}
