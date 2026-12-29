import {Component, signal} from '@angular/core';
import {BaftRatingComponent} from '../../angular';

// Load styles/tokens.css and styles/rating.css globally.
@Component({
  selector: 'app-docs-rating-demo', standalone: true, imports: [BaftRatingComponent],
  template: `
    <div lang="en" dir="ltr" data-example="rating">
      <baft-rating label="Delivery rating" locale="en" [value]="value()" (valueChange)="value.set($event)"/>
    </div>
  `,
})
export class RatingDemo { readonly value = signal(4); }
