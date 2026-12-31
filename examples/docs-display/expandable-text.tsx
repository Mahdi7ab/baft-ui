import {BaftExpandableText} from '../../react';
import '../../styles/tokens.css';
import '../../styles/accessibility.css';
import '../../styles/text-display.css';

export function ExpandableTextDemo() {
  return <div lang="fa" dir="rtl" data-example="expandable-text">
    <BaftExpandableText text="سفارش برای تحویل آماده است. پیک می‌تواند بسته‌ها را از ورودی انبار مرکزی دریافت کند." maxWords={8}/>
  </div>;
}
