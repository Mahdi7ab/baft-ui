import {BaftCard} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

export function CardDemo() {
  return (
    <div lang="fa" dir="rtl" data-example="card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>
      <BaftCard cardTitle="راهنمای تحویل بسته‌های سفارش ۱۰۴۲ به واحد تدارکات ساختمان مرکزی آبان">
        <p style={{margin: 0}}>
          پیک باید از ورودی بارگیری خیابان بهشتی وارد شود و سه بستهٔ کاغذ را به مسئول پذیرش تدارکات در طبقهٔ همکف تحویل دهد.
          اگر ورودی بسته بود، پیش از ترک محل با گیرنده تماس بگیرد تا مسیر جایگزین را اعلام کند.
        </p>
      </BaftCard>
    </div>
  );
}
