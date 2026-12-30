import {useState} from 'react';
import {BaftCarousel, type BaftCarouselSlide} from '../../react';
import '../../styles/tokens.css';
import '../../styles/carousel.css';

const slides: readonly BaftCarouselSlide[] = [
  {
    "id": "1",
    "title": "ثبت سفارش",
    "description": "سفارش ثبت شد."
  },
  {
    "id": "2",
    "title": "آماده‌سازی",
    "description": "مرسوله در حال آماده‌سازی است."
  },
  {
    "id": "3",
    "title": "ارسال",
    "description": "مرسوله به پیک تحویل شد."
  }
];

export function CarouselDemo() {
  const [index, setIndex] = useState(0);
  return <div lang="fa" dir="rtl">
    <BaftCarousel label="پیگیری ارسال" locale="fa" slides={slides} index={index} onIndexChange={setIndex}/>
  </div>;
}
