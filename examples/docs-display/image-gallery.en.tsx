import {BaftImageGallery} from '../../react';
import '../../styles/tokens.css';
import '../../styles/media.css';

// Replace these example paths with your own image URLs.
const images = [
  {id: 'parcel', src: './assets/gallery-art/parcel.svg', alt: 'Sealed cardboard parcel', caption: 'Packed order'},
  {id: 'warehouse', src: './assets/gallery-art/warehouse.svg', alt: 'Warehouse entrance with a loading door', caption: 'Central warehouse'},
  {id: 'van', src: './assets/gallery-art/van.svg', alt: 'Delivery van with two wheels', caption: 'Courier pickup'},
];

export function ImageGalleryDemo() {
  return <div lang="en" dir="ltr" data-example="image-gallery">
    <BaftImageGallery label="Order photos" locale="en" images={images}/>
  </div>;
}
