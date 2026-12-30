import {useState} from 'react';
import {BaftCarousel, type BaftCarouselSlide} from '../../react';
import '../../styles/tokens.css';
import '../../styles/carousel.css';

const slides: readonly BaftCarouselSlide[] = [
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

export function CarouselDemo() {
  const [index, setIndex] = useState(0);
  return <div lang="en" dir="ltr">
    <BaftCarousel label="Delivery updates" locale="en" slides={slides} index={index} onIndexChange={setIndex}/>
  </div>;
}
