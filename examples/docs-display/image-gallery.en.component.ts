import {Component} from '@angular/core';
import {BaftImageGalleryComponent} from '../../angular';

// Load styles/tokens.css and styles/media.css globally. Replace the example image paths.
@Component({
  selector: 'app-docs-image-gallery-demo', standalone: true, imports: [BaftImageGalleryComponent],
  template: `
    <div lang="en" dir="ltr" data-example="image-gallery">
      <baft-image-gallery label="Order photos" locale="en" [images]="images"/>
    </div>
  `,
})
export class ImageGalleryDemo {
  readonly images = [
  {id: 'parcel', src: './assets/gallery-art/parcel.svg', alt: 'Sealed cardboard parcel', caption: 'Packed order'},
  {id: 'warehouse', src: './assets/gallery-art/warehouse.svg', alt: 'Warehouse entrance with a loading door', caption: 'Central warehouse'},
  {id: 'van', src: './assets/gallery-art/van.svg', alt: 'Delivery van with two wheels', caption: 'Courier pickup'},
  ];
}
