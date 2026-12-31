import {Component} from '@angular/core';
import {BaftColorContrastComponent} from '../../angular';

@Component({selector: 'app-docs-color-contrast-fa', standalone: true, imports: [BaftColorContrastComponent],
  template: `<div lang="fa" dir="rtl"><baft-color-contrast label="بررسی خوانایی رنگ" locale="fa" foreground="#1D4ED8" background="#FFFFFF" sample="نمونه"/></div>`})
export class ColorContrastDemoComponent { }
