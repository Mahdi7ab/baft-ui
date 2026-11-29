import {Component, signal} from '@angular/core';
import {UiButtonComponent} from '../angular';

// Load styles/tokens.css globally in the host application.
@Component({
  selector: 'app-button-example',
  standalone: true,
  imports: [UiButtonComponent],
  template: `
    <button app-button
      variant="primary"
      size="md"
      [disabled]="false"
      [loading]="false"
      [fullWidth]="false"
      (click)="increment()">افزایش شمارنده</button>
    <span role="status">تعداد: {{ formatCount() }}</span>
  `,
})
export class ButtonExampleComponent {
  private readonly count = signal(0);

  increment() {
    this.count.update(count => count + 1);
  }

  formatCount(): string {
    return this.count().toLocaleString('fa');
  }
}
