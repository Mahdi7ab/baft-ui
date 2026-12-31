import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateRangePresetsComponent, resolveDateRangePreset, type BaftDateRangePreset} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-date-range-presets-example', standalone: true, imports: [BaftDateRangePresetsComponent, ReactiveFormsModule],
  template: `<div lang="en" dir="ltr">
    <baft-date-range-presets label="Reporting period" today="2026-04-06" calendar="gregorian" locale="en" [formControl]="preset" />
    <p role="status">@if (range; as current) {<bdi dir="ltr">{{current.from}} – {{current.to}}</bdi>}</p>
  </div>`})
export default class DateRangePresetsExampleComponent {
  readonly preset = new FormControl<BaftDateRangePreset | null>('last-7-days');
  get range() {return this.preset.value && resolveDateRangePreset(this.preset.value, '2026-04-06', 'gregorian');}
}
