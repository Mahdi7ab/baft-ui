import {Component, computed, signal} from '@angular/core';
import {BaftThemeToggleComponent, type BaftThemeMode} from '../../angular';
import {injectMediaQuery} from '../../angular/utilities/media-query';

// Load styles/tokens.css and styles/theme-toggle.css globally.
@Component({
  selector: 'app-theme-toggle-demo', standalone: true, imports: [BaftThemeToggleComponent],
  template: `
    <div dir="ltr" lang="en" [attr.data-theme]="theme()">
      <baft-theme-toggle label="Theme" [labels]="labels" [(value)]="mode" />
      <p>This choice applies only to this example.</p>
    </div>
  `,
})
export class ThemeToggleDemoComponent {
  readonly labels = {light: 'Light', dark: 'Dark', system: 'System'};
  readonly mode = signal<BaftThemeMode>('system');
  private readonly systemDark = injectMediaQuery('(prefers-color-scheme: dark)');
  readonly theme = computed(() => this.mode() === 'system' ? (this.systemDark() ? 'dark' : 'light') : this.mode());
}
