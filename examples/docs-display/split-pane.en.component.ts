import {Component, signal} from '@angular/core';
import {BaftSplitPaneComponent} from '../../angular';

// Load styles/tokens.css and styles/split-pane.css globally.
@Component({selector: 'app-docs-split-pane-demo', standalone: true, imports: [BaftSplitPaneComponent],
  template: `
    <div lang="en" dir="ltr" data-example="split-pane">
      <baft-split-pane label="Resize panels" [value]="size()" (valueChange)="size.set($event)">
        <p splitPrimary style="padding: 1rem">Order list</p>
        <p splitSecondary style="padding: 1rem">Order 1042 details</p>
      </baft-split-pane>
    </div>`,
})
export class SplitPaneDemo {
  readonly size = signal(40);
}
