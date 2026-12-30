import {Component} from '@angular/core';
import {BaftCarouselComponent, type BaftCarouselSlide} from '../../angular';

// Load styles/tokens.css and styles/carousel.css globally.
@Component({
  selector: 'app-carousel-demo', standalone: true, imports: [BaftCarouselComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: `<baft-carousel label="پیگیری ارسال" locale="fa" [slides]="slides" [(index)]="index" />`,
})
export class CarouselDemo {
  readonly slides: readonly BaftCarouselSlide[] = [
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
  index = 0;
}
