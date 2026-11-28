import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-platform-admin-page-shell', standalone: true, imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section dir="rtl" class="baft-pattern-admin">@if (showHeader()) { <header>
      <span aria-hidden="true"><ng-content select="[page-icon]" /></span><div><small>{{eyebrow()}}</small><h1>{{title()}}</h1>@if (description()) { <p>{{description()}}</p> }</div>
      <div class="baft-admin-actions"><ng-content select="[page-actions]" /></div>
    </header> }<ng-content /></section>
  `,
})
export class PlatformAdminPageShellComponent {
  readonly title = input.required<string>();
  readonly eyebrow = input('مدیریت پلتفرم');
  readonly description = input('');
  readonly showHeader = input(true);
}
