import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftSegmentedControlComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-segmented-control-demo', standalone: true, imports: [BaftSegmentedControlComponent, ReactiveFormsModule],
  template: `<div lang="en" dir="ltr" data-example="segmented-control">
    <baft-segmented-control label="Report period" [options]="options" [formControl]="control"/>
  </div>`})
export class SegmentedControlDemo {
  readonly control = new FormControl('day', {nonNullable: true});
  readonly options = [{"value":"day","label":"Day"},{"value":"week","label":"Week"}];
}
