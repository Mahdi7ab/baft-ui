import {Component} from '@angular/core';
import {BaftCarouselComponent, type BaftCarouselSlide} from '../../angular';

// Load styles/tokens.css and styles/carousel.css globally.
@Component({
  selector: 'app-carousel-demo-en', standalone: true, imports: [BaftCarouselComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: `<baft-carousel label="Delivery updates" locale="en" [slides]="slides" [(index)]="index" />`,
})
export class CarouselEnglishDemo {
  readonly slides: readonly BaftCarouselSlide[] = [
  {
    "id": "1",
    "title": "Order placed",
    "description": "The order was received."
  },
  {
    "id": "2",
    "title": "Preparing",
    "description": "The shipment is being prepared."
  },
  {
    "id": "3",
    "title": "Dispatched",
    "description": "The courier has the shipment."
  }
];
  index = 0;
}
