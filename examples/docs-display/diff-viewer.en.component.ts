import {Component} from '@angular/core';
import {BaftDiffViewerComponent} from '../../angular';

// Load styles/tokens.css and styles/diff-viewer.css globally.
@Component({selector: 'app-diff-viewer-demo', standalone: true, imports: [BaftDiffViewerComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `
    <baft-diff-viewer label="Order note changes" locale="en" [before]="before" [after]="after" />`})
export class DiffViewerDemoComponent {
  readonly before = "Delivery in the morning\nCall on arrival";
  readonly after = "Delivery in the afternoon\nCall on arrival";
}
