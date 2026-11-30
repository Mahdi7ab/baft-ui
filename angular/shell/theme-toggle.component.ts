import {ChangeDetectionStrategy, Component, input, model} from '@angular/core';
import {defaultThemeModeLabels, themeIcons, themeModes, type BaftThemeMode, type BaftThemeModeLabels} from '../../shared/menu/theme';
import {injectBaftId} from '../utilities/id';
export type {BaftThemeMode, BaftThemeModeLabels} from '../../shared/menu/theme';

@Component({
  selector: 'baft-theme-toggle', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  host: {class: 'bf-theme-toggle', role: 'radiogroup', '[attr.aria-label]': 'label()', '[attr.data-icons-only]': 'iconsOnly() ? true : null'},
  template: `
    @for (mode of modes; track mode) {
      <label class="bf-theme-option" [attr.title]="iconsOnly() ? labels()[mode] : null">
        <input type="radio" [name]="name" [value]="mode" [checked]="value() === mode" [disabled]="disabled()" (change)="value.set(mode)">
        <span class="bf-theme-segment">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path [attr.d]="icons[mode]" /></svg>
          <span class="bf-theme-label">{{ labels()[mode] }}</span>
        </span>
      </label>
    }
  `,
})
export class BaftThemeToggleComponent {
  readonly value = model<BaftThemeMode>('light');
  readonly label = input('حالت نمایش');
  readonly labels = input<BaftThemeModeLabels>(defaultThemeModeLabels);
  readonly iconsOnly = input(false);
  readonly disabled = input(false);
  protected readonly name = injectBaftId('bf-theme-');
  protected readonly modes = themeModes;
  protected readonly icons = themeIcons;
}
