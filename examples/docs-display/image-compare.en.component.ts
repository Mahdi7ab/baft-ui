import {Component} from '@angular/core';
import {BaftImageCompareComponent} from '../../angular';

// Load styles/tokens.css and styles/image-compare.css globally.
@Component({
  selector: 'app-docs-image-compare-demo', standalone: true, imports: [BaftImageCompareComponent],
  template: `<div lang="en" dir="ltr" data-example="image-compare">
    <baft-image-compare label="Packaging comparison" locale="en" [before]="before" [after]="after"/>
  </div>`,
})
export class ImageCompareDemo {
  readonly before = {"src":"./assets/gallery-art/parcel-before.svg","alt":"Open parcel","label":"Before"};
  readonly after = {"src":"./assets/gallery-art/parcel.svg","alt":"Sealed parcel","label":"After"};
}
