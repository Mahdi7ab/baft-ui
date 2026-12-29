import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftSliderComponent} from '../../angular';

// Load styles/tokens.css and styles/controls-extra.css globally.
@Component({selector: 'app-docs-slider-demo', standalone: true, imports: [BaftSliderComponent, ReactiveFormsModule],
  template: `<div lang="en" dir="ltr" data-example="slider">
    <baft-slider label="Brightness" locale="en" [formControl]="control" [min]="0" [max]="100" [step]="5"/>

  </div>`})
export class SliderDemo { readonly control = new FormControl(35, {nonNullable: true}); }
