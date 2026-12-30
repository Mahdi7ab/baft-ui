import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {diffLabels, textDiff} from '../../shared/record-views/text-diff';
export type {BaftDiffKind, BaftDiffLine, BaftTextDiff} from '../../shared/record-views/text-diff';

@Component({selector: 'baft-diff-viewer', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="bf-diff-viewer" [attr.lang]="locale()" [attr.aria-label]="label() || text().title">
    <header><strong>{{label() || text().title}}</strong><span>{{text().summary(diff().added, diff().removed)}}</span></header>
    @if (diff().truncated) {<p class="bf-diff-viewer__note">{{text().truncated}}</p>}
    @if (diff().coarse) {<p class="bf-diff-viewer__note">{{text().coarse}}</p>}
    @if (diff().lines.length) {
      <div class="bf-diff-viewer__scroll" tabindex="0" role="region" [attr.aria-label]="text().table">
        <table><caption class="bf-visually-hidden">{{text().table}}</caption><thead><tr>
          <th scope="col">{{text().before}}</th><th scope="col">{{text().after}}</th><th scope="col">{{text().change}}</th>
          <th scope="col">{{text().text}}</th></tr></thead><tbody>
          @for (line of diff().lines; track $index) {<tr [attr.data-kind]="line.kind">
            <td class="bf-diff-viewer__number" dir="ltr">{{line.before}}</td><td class="bf-diff-viewer__number" dir="ltr">{{line.after}}</td>
            <td class="bf-diff-viewer__kind"><span aria-hidden="true">{{line.kind === 'added' ? '+' : line.kind === 'removed' ? '−' : '·'}}</span>
              <span class="bf-visually-hidden">{{text()[line.kind]}}</span></td><td><code dir="auto">{{line.text}}</code></td>
          </tr>}
        </tbody></table>
      </div>
    } @else {<p class="bf-diff-viewer__note">{{text().empty}}</p>}
  </section>`})
export class BaftDiffViewerComponent {
  readonly before = input.required<string>();
  readonly after = input.required<string>();
  readonly label = input('');
  readonly locale = input('fa');
  readonly maxLines = input<number>();
  protected readonly diff = computed(() => textDiff(this.before(), this.after(), this.maxLines()));
  protected readonly text = computed(() => diffLabels(this.locale()));
}
