import {Component, signal} from '@angular/core';
import {BaftRatingDistributionComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-rating-distribution-example', standalone: true, imports: [BaftRatingDistributionComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-rating-distribution label="امتیازهای مشتریان" locale="fa"
    [counts]="counts" [selectable]="true" [selectedRating]="rating()" (selectedRatingChange)="rating.set($event)" />`})
export default class RatingDistributionExampleComponent {
  readonly counts = [2, 4, 7, 18, 29];
  readonly rating = signal<number | null>(null);
}
