import {Component, signal} from '@angular/core';
import {UiButtonComponent} from '../angular';

// Load styles/tokens.css globally in the host application.
@Component({
  selector: 'app-button-example-en',
  standalone: true,
  imports: [UiButtonComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: `
    <button app-button
      variant="primary"
      size="md"
      [disabled]="false"
      [loading]="false"
      [fullWidth]="false"
      (click)="increment()">Increment counter</button>
    <span role="status">Count: {{ formatCount() }}</span>
  `,
})
export class ButtonEnglishExampleComponent {
  private readonly count = signal(0);

  increment() {
    this.count.update(count => count + 1);
  }

  formatCount(): string {
    return this.count().toLocaleString('en-US');
  }
}
