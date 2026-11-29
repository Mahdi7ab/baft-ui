import {ChangeDetectionStrategy, Component, inject, input, linkedSignal, model} from '@angular/core';
import {_IdGenerator} from '@angular/cdk/a11y';
import type {BaftShellGroup, BaftShellTheme} from './types';
export type * from './types';

@Component({selector: 'baft-loading-bar', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<progress class="bf-shell-progress" [attr.aria-label]="label()"></progress>`})
export class BaftLoadingBar {
  readonly label = input('در حال بارگذاری');
}
@Component({selector: 'baft-splash', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="bf-shell-splash" role="status"><ng-content>در حال بارگذاری…</ng-content></div>`})
export class BaftSplash {}

@Component({selector: 'baft-app-shell', standalone: true, imports: [BaftLoadingBar, BaftSplash],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bf-shell" [attr.data-theme]="theme()">
      @if (showSplash()) { <baft-splash><ng-content select="[baftShellSplash]">{{ loadingLabel() }}</ng-content></baft-splash> }
      <div class="bf-shell-layout" [hidden]="showSplash()">
        <a class="bf-shell-skip" [href]="'#'+id+'-main'">{{ skipLabel() }}</a>
        <header class="bf-shell-header"><ng-content select="[baftShellBrand]"/><ng-content select="[baftShellToolbar]"/>
          <div class="bf-shell-actions"><ng-content select="[baftShellNotifications]"/><ng-content select="[baftShellAccountActions]"/>
            <button type="button" [attr.aria-pressed]="theme() === 'dark'" (click)="theme.set(theme() === 'dark' ? 'light' : 'dark')">{{ themeLabel() }}</button>
          </div>
        </header>
        @if (loading()) { <baft-loading-bar [label]="loadingLabel()"/> }
        @if (groups().length) {
          <aside class="bf-shell-side" (keydown.escape)="!$event.defaultPrevented && close(trigger, trigger)">
            <button #trigger type="button" class="bf-shell-toggle" [attr.aria-expanded]="expanded()" [attr.aria-controls]="id+'-nav'"
              (click)="expanded.set(!expanded())">{{ navigationLabel() }}</button>
            <nav [id]="id+'-nav'" [attr.aria-label]="navigationLabel()" [attr.data-expanded]="expanded()">
              @for (group of groups(); track group.label) {
                <details open><summary>{{ group.label }}</summary>
                  @for (link of group.links; track link.href) {
                    <a [href]="link.href" [attr.aria-current]="link.href === currentRoute() ? 'page' : null"
                      (click)="!($event.ctrlKey || $event.metaKey || $event.shiftKey || $event.altKey) && close(trigger, main)">{{ link.label }}</a>
                  }
                </details>
              }
            </nav>
          </aside>
        }
        <main #main class="bf-shell-main" [id]="id+'-main'" tabindex="-1" [attr.aria-busy]="loading()"><ng-content/></main>
      </div>
    </div>`})
export class BaftAppShell {
  protected readonly id = inject(_IdGenerator).getId('bf-shell-');
  readonly groups = input<readonly BaftShellGroup[]>([]);
  /** The host route also changes for toolbar links and browser history. */
  readonly currentRoute = input<string>();
  protected readonly expanded = linkedSignal({source: this.currentRoute, computation: () => false});
  readonly theme = model<BaftShellTheme>('light');
  readonly loading = input(false);
  readonly showSplash = input(false);
  readonly navigationLabel = input('ناوبری');
  readonly themeLabel = input('حالت تیره');
  readonly loadingLabel = input('در حال بارگذاری');
  readonly skipLabel = input('رفتن به محتوا');
  protected close(trigger: HTMLElement, destination: HTMLElement) {
    if (this.expanded() && trigger.getClientRects().length) {
      this.expanded.set(false); destination.focus();
    }
  }
}
export {BaftAppShell as BaftAppShellComponent, BaftLoadingBar as BaftLoadingBarComponent, BaftSplash as BaftSplashComponent};
