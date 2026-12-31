import {BaftImageGallery} from '../../react';
import '../../styles/tokens.css';
import '../../styles/media.css';

// Replace these example paths with your own image URLs.
const images = [
  {id: 'parcel', src: './assets/gallery-art/parcel.svg', alt: 'بستهٔ مقوایی مهروموم‌شده', caption: 'سفارش بسته‌بندی‌شده'},
  {id: 'warehouse', src: './assets/gallery-art/warehouse.svg', alt: 'ورودی انبار با در بارگیری', caption: 'انبار مرکزی'},
  {id: 'van', src: './assets/gallery-art/van.svg', alt: 'خودروی حمل سفارش', caption: 'دریافت توسط پیک'},
];

export function ImageGalleryDemo() {
  return <div lang="fa" dir="rtl" data-example="image-gallery">
    <BaftImageGallery label="تصاویر سفارش" locale="fa" images={images}/>
  </div>;
}
