import {Component} from '@angular/core';
import {BaftImageCompareComponent} from '../../angular';

// Load styles/tokens.css and styles/image-compare.css globally.
@Component({
  selector: 'app-docs-image-compare-demo', standalone: true, imports: [BaftImageCompareComponent],
  template: `<div lang="fa" dir="rtl" data-example="image-compare">
    <baft-image-compare label="مقایسهٔ بسته‌بندی" locale="fa" [before]="before" [after]="after"/>
  </div>`,
})
export class ImageCompareDemo {
  readonly before = {"src":"./assets/gallery-art/parcel-before.svg","alt":"بستهٔ باز","label":"قبل"};
  readonly after = {"src":"./assets/gallery-art/parcel.svg","alt":"بستهٔ مهروموم‌شده","label":"بعد"};
}
