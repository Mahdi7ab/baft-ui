import {normalizeProgress} from '../../shared/feedback/progress';
import {ChangeDetectionStrategy, Component, computed, input, linkedSignal, model, signal} from '@angular/core';
import {injectBaftId} from '../utilities/id';
import {injectMediaQuery} from '../utilities/media-query';
import {defaultNavigationModeLabels, focusShellContent, menuModeIcons, narrowShellQuery, nextMenuMode} from '../../shared/menu/shell';
import {BaftMenuComponent, baftMenuIcons, type BaftMenuMode} from '../navigation/menu.component';
import type {BaftShellGroup} from './types';
import {defaultThemeModeLabels, resolveTheme, systemDarkQuery, type BaftThemeMode, type BaftThemeModeLabels} from '../../shared/menu/theme';
import {BaftThemeToggleComponent} from './theme-toggle.component';
export * from './theme-toggle.component';
export type * from './types';

@Component({selector: 'baft-loading-bar', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<progress class="bf-shell-progress" [attr.aria-label]="label()"
    [attr.value]="progress()?.value" [attr.max]="progress()?.max"></progress>`})
export class BaftLoadingBar {
  readonly label = input('در حال بارگذاری');
  readonly value = input<number | null>();
  readonly max = input<number | undefined>(1);
  protected readonly progress = computed(() => normalizeProgress(this.value(), this.max()));
}
@Component({selector: 'baft-splash', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="bf-shell-splash" role="status"><ng-content>در حال بارگذاری…</ng-content></div>`})
export class BaftSplash {}

@Component({selector: 'baft-app-shell', standalone: true, imports: [BaftLoadingBar, BaftSplash, BaftMenuComponent, BaftThemeToggleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bf-shell" [attr.data-theme]="resolvedTheme()">
      @if (showSplash()) { <baft-splash><ng-content select="[baftShellSplash]">{{ loadingLabel() }}</ng-content></baft-splash> }
      <div class="bf-shell-layout" [hidden]="showSplash()">
        <a class="bf-shell-skip bf-skip-link" [href]="'#'+id+'-main'" (click)="skipToContent($event, main)">{{ skipLabel() }}</a>
        <header class="bf-shell-header">
          @if (collapsibleNavigation() && groups().length) {
            <button type="button" class="bf-shell-mode bf-shell-mode-desktop" [attr.aria-controls]="id+'-nav'"
              [attr.aria-expanded]="desktopMode() !== 'closed'" [attr.aria-label]="navigationModeLabels()[nextMode()]"
              [title]="navigationModeLabels()[nextMode()]" (click)="desktopMode.set(nextMode())">
              <svg class="bf-menu-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path [attr.d]="modeIcons[nextMode()]" /></svg>
            </button>
          }
          <ng-content select="[baftShellBrand]"/><ng-content select="[baftShellToolbar]"/>
          <div class="bf-shell-actions"><ng-content select="[baftShellNotifications]"/><ng-content select="[baftShellAccountActions]"/>
            <baft-theme-toggle class="bf-shell-theme" [iconsOnly]="true" [label]="themeLabel()" [labels]="themeModeLabels()"
              [value]="theme()" (valueChange)="theme.set($event)" />
          </div>
        </header>
        @if (loading()) { <baft-loading-bar [label]="loadingLabel()"/> }
        @if (groups().length) {
          <aside class="bf-shell-side" [attr.data-mode]="sideMode()" [hidden]="!narrow() && sideMode() === 'closed'"
            (keydown.escape)="!$event.defaultPrevented && close(trigger, trigger)">
            <div class="bf-shell-mobile-controls">
              <button #trigger type="button" class="bf-shell-toggle" [attr.aria-expanded]="expanded()" [attr.aria-controls]="id+'-nav'"
                (click)="expanded.set(!expanded())">
                @if (collapsibleNavigation()) {
                  <svg class="bf-menu-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path [attr.d]="menuIcon" /></svg>
                }
                <span>{{ navigationLabel() }}</span>
              </button>
              @if (collapsibleNavigation() && expanded()) {
                <button type="button" class="bf-shell-mode bf-shell-mode-mobile" [attr.aria-controls]="id+'-nav'"
                  [attr.aria-pressed]="mobileIcons()" [attr.aria-label]="navigationModeLabels().icons" [title]="navigationModeLabels().icons"
                  (click)="mobileIcons.set(!mobileIcons())">
                  <svg class="bf-menu-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path [attr.d]="modeIcons.icons" /></svg>
                </button>
              }
            </div>
            <nav baftMenu [id]="id+'-nav'" [label]="navigationLabel()" [attr.data-expanded]="expanded()" [mode]="sideMode()"
              [groups]="groups()" [currentHref]="currentRoute()" (linkClick)="follow($event.event, trigger, main)"></nav>
          </aside>
        }
        <main #main class="bf-shell-main" [id]="id+'-main'" tabindex="-1" [attr.aria-busy]="loading()"><ng-content/></main>
      </div>
    </div>`})
export class BaftAppShell {
  protected readonly id = injectBaftId('bf-shell-');
  readonly groups = input<readonly BaftShellGroup[]>([]);
  /** The host route also changes for toolbar links and browser history. */
  readonly currentRoute = input<string>();
  protected readonly expanded = linkedSignal({source: this.currentRoute, computation: () => false});
  readonly collapsibleNavigation = input(false);
  readonly navigationModeLabels = input<Readonly<Record<BaftMenuMode, string>>>(defaultNavigationModeLabels);
  protected readonly narrow = injectMediaQuery(narrowShellQuery);
  protected readonly desktopMode = signal<BaftMenuMode>('open');
  protected readonly mobileIcons = signal(false);
  protected readonly modeIcons = menuModeIcons;
  protected readonly menuIcon = baftMenuIcons.menu;
  protected readonly nextMode = computed(() => nextMenuMode[this.desktopMode()]);
  protected readonly sideMode = computed<BaftMenuMode>(() => {
    const mobileMode = !this.expanded() ? 'closed' : this.mobileIcons() ? 'icons' : 'open';
    return !this.collapsibleNavigation() ? 'open' : this.narrow() ? mobileMode : this.desktopMode();
  });
  readonly theme = model<BaftThemeMode>('light');
  protected readonly systemDark = injectMediaQuery(systemDarkQuery);
  protected readonly resolvedTheme = computed(() => resolveTheme(this.theme(), this.systemDark()));
  readonly loading = input(false);
  readonly showSplash = input(false);
  readonly navigationLabel = input('ناوبری');
  readonly themeLabel = input('حالت نمایش');
  readonly themeModeLabels = input<BaftThemeModeLabels>(defaultThemeModeLabels);
  readonly loadingLabel = input('در حال بارگذاری');
  readonly skipLabel = input('رفتن به محتوا');
  protected readonly skipToContent = focusShellContent;
  protected follow(event: MouseEvent, trigger: HTMLElement, main: HTMLElement) {
    if (event.button === 0 && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      this.close(trigger, main);
    }
  }
  protected close(trigger: HTMLElement, destination: HTMLElement) {
    if (this.expanded() && trigger.getClientRects().length) {
      this.expanded.set(false); destination.focus();
    }
  }
}
export {BaftAppShell as BaftAppShellComponent, BaftLoadingBar as BaftLoadingBarComponent, BaftSplash as BaftSplashComponent};
