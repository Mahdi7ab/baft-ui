import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {colorContrastModel} from '../shared/color-contrast';

@Component({selector: 'baft-color-contrast', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-contrast" [attr.lang]="locale()" [attr.dir]="dir()">
    <figcaption>{{label()}}</figcaption>
    @if (!m.valid) {<p class="bf-contrast__message">{{m.text.invalid}}</p>} @else {
      <div class="bf-contrast__sample" aria-hidden="true" [style.color]="m.foreground" [style.background-color]="m.background">{{sample()}}</div>
      <p class="bf-contrast__ratio">{{m.text.ratio}} <strong><bdi>{{m.displayRatio}}:1</bdi></strong></p>
      <dl class="bf-contrast__colors">
        <div><dt>{{m.text.foreground}}</dt><dd><bdi>{{m.foreground}}</bdi></dd></div>
        <div><dt>{{m.text.background}}</dt><dd><bdi>{{m.background}}</bdi></dd></div>
      </dl>
      <table class="bf-contrast__table" [attr.aria-label]="m.text.table">
        <thead><tr><td></td><th scope="col" [attr.aria-label]="m.text.aa">AA</th><th scope="col" [attr.aria-label]="m.text.aaa">AAA</th></tr></thead>
        <tbody>@for (size of sizes; track size) {
          <tr><th scope="row">{{m.text[size]}}</th>
            @for (level of levels; track level) {
              <td [attr.data-pass]="m[size][level]"><span aria-hidden="true">{{m[size][level] ? '✓' : '×'}}</span>
                {{m[size][level] ? m.text.pass : m.text.fail}}</td>
            }
          </tr>
        }</tbody>
      </table>
    }
  </figure>`})
export class BaftColorContrastComponent {
  readonly label = input.required<string>(); readonly foreground = input.required<string>(); readonly background = input.required<string>();
  readonly sample = input('Aa'); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr' | undefined>();
  protected readonly sizes = ['normal', 'large'] as const; protected readonly levels = ['aa', 'aaa'] as const;
  protected readonly model = computed(() => colorContrastModel(this.foreground(), this.background(), this.locale()));
}
