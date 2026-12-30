import {Component} from '@angular/core';
import {BaftDiffViewerComponent} from '../../angular';

// Load styles/tokens.css and styles/diff-viewer.css globally.
@Component({selector: 'app-diff-viewer-demo', standalone: true, imports: [BaftDiffViewerComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `
    <baft-diff-viewer label="تغییرات یادداشت سفارش" locale="fa" [before]="before" [after]="after" />`})
export class DiffViewerDemoComponent {
  readonly before = "تحویل در نوبت صبح\nهنگام رسیدن تماس بگیرید";
  readonly after = "تحویل در نوبت عصر\nهنگام رسیدن تماس بگیرید";
}
