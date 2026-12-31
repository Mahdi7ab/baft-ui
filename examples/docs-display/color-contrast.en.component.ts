import {Component} from '@angular/core';
import {BaftColorContrastComponent} from '../../angular';

@Component({selector: 'app-docs-color-contrast-en', standalone: true, imports: [BaftColorContrastComponent],
  template: `<div lang="en" dir="ltr"><baft-color-contrast label="Color contrast check" locale="en" foreground="#1D4ED8" background="#FFFFFF" sample="Sample"/></div>`})
export class ColorContrastDemoComponent { }
