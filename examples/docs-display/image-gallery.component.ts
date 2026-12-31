import {Component} from '@angular/core';
import {BaftImageGalleryComponent} from '../../angular';

// Load styles/tokens.css and styles/media.css globally. Replace the example image paths.
@Component({
  selector: 'app-docs-image-gallery-demo', standalone: true, imports: [BaftImageGalleryComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="image-gallery">
      <baft-image-gallery label="تصاویر سفارش" locale="fa" [images]="images"/>
    </div>
  `,
})
export class ImageGalleryDemo {
  readonly images = [
  {id: 'parcel', src: './assets/gallery-art/parcel.svg', alt: 'بستهٔ مقوایی مهروموم‌شده', caption: 'سفارش بسته‌بندی‌شده'},
  {id: 'warehouse', src: './assets/gallery-art/warehouse.svg', alt: 'ورودی انبار با در بارگیری', caption: 'انبار مرکزی'},
  {id: 'van', src: './assets/gallery-art/van.svg', alt: 'خودروی حمل سفارش', caption: 'دریافت توسط پیک'},
  ];
}
