import {Component} from '@angular/core';
import {BaftCardComponent} from '../../angular';

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-card-demo',
  standalone: true,
  imports: [BaftCardComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <baft-card cardTitle="راهنمای تحویل بسته‌های سفارش ۱۰۴۲ به واحد تدارکات ساختمان مرکزی آبان">
        <p style="margin: 0">
          پیک باید از ورودی بارگیری خیابان بهشتی وارد شود و سه بستهٔ کاغذ را به مسئول پذیرش تدارکات در طبقهٔ همکف تحویل دهد.
          اگر ورودی بسته بود، پیش از ترک محل با گیرنده تماس بگیرد تا مسیر جایگزین را اعلام کند.
        </p>
      </baft-card>
    </div>
  `,
})
export class CardDemo {}
