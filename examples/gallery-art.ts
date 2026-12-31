import type {BaftGalleryImage} from '../shared/image-gallery';

/** Original illustrations served from examples/public/assets/gallery-art. */
export function demoGalleryImages(english: boolean): readonly BaftGalleryImage[] {
  return [
    {id: 'parcel', src: './assets/gallery-art/parcel.svg', alt: english ? 'Sealed cardboard parcel' : 'بستهٔ مقوایی مهروموم‌شده', caption: english ? 'Packed order' : 'سفارش بسته‌بندی‌شده'},
    {id: 'warehouse', src: './assets/gallery-art/warehouse.svg', alt: english ? 'Warehouse entrance with a loading door' : 'ورودی انبار با در بارگیری', caption: english ? 'Central warehouse' : 'انبار مرکزی'},
    {id: 'van', src: './assets/gallery-art/van.svg', alt: english ? 'Delivery van with two wheels' : 'خودروی حمل سفارش', caption: english ? 'Courier pickup' : 'دریافت توسط پیک'},
  ];
}
