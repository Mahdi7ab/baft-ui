import {Component, signal} from '@angular/core';
import {BaftRatingDistributionComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-rating-distribution-example-en', standalone: true, imports: [BaftRatingDistributionComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-rating-distribution label="Customer ratings" locale="en"
    [counts]="counts" [selectable]="true" [selectedRating]="rating()" (selectedRatingChange)="rating.set($event)" />`})
export default class RatingDistributionEnglishExampleComponent {
  readonly counts = [2, 4, 7, 18, 29];
  readonly rating = signal<number | null>(null);
}
