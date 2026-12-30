import {AfterViewInit, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, input, NgZone, output, computed, viewChild} from '@angular/core';
import {navigateSearchResults, trackSearchPointer} from '../../shared/navigation/keyboard';
import {NavigationPanelDirective} from './panel-position.directive';
export interface SearchResult { id: string; label: string; detail?: string; value?: string; }
export interface SearchGroup { id: string; label: string; results: readonly SearchResult[]; }
export interface SearchSelection { groupId: string; result: SearchResult; }
@Component({
  selector: 'app-global-search', standalone: true, imports: [NavigationPanelDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section #search baftNavigationPanel role="search" class="ui-nav" [attr.aria-label]="label()" (keydown)="navigateSearchResults($event, search, open(), changeOpen)" (focusout)="onBlur($event)">
      <div class="ui-nav-row"><input #field type="search" [attr.aria-label]="label()" [placeholder]="label()" [value]="query()"
        (focus)="openChange.emit(true)" (input)="queryChange.emit(field.value); openChange.emit(true)">
        @if (query()) { <button type="button" (click)="field.focus(); queryChange.emit('')">{{ clearLabel() }}</button> }
      </div>
      @if (open()) { <div class="ui-nav-panel ui-nav-stack">
        @if (loading()) { <p role="status">{{ loadingLabel() }}</p> } @else if (!query().trim()) { <p>{{ prompt() }}</p> } @else {
          @for (g of populated(); track g.id) { <section class="ui-nav-stack"><strong>{{ g.label }}</strong>
            @for (result of g.results; track result.id) { <button type="button" (click)="field.focus(); selectResult.emit({groupId:g.id, result})">
              {{ result.label }}<small>{{ result.detail }} {{ result.value }}</small></button> }
          </section> } @empty { <p role="status">{{ emptyLabel() }}</p> }
        }
      </div> }
    </section>
  `,
})
export class UiGlobalSearchComponent implements AfterViewInit {
  protected readonly navigateSearchResults = navigateSearchResults;
  protected readonly changeOpen = (open: boolean) => this.openChange.emit(open);
  private readonly search = viewChild.required<ElementRef<HTMLElement>>('search');
  private readonly destroy = inject(DestroyRef);
  private readonly zone = inject(NgZone);
  private pointer?: ReturnType<typeof trackSearchPointer>;
  readonly query = input<string>('');
  readonly groups = input<readonly SearchGroup[]>([]);
  readonly loading = input<boolean>(false);
  readonly open = input<boolean>(true);
  readonly label = input<string>('جستجو');
  readonly prompt = input<string>('نام محصول یا تأمین‌کننده را وارد کنید');
  readonly emptyLabel = input<string>('نتیجه‌ای یافت نشد');
  readonly clearLabel = input<string>('پاک کردن');
  readonly loadingLabel = input<string>('در حال جستجو…');
  readonly queryChange = output<string>();
  readonly openChange = output<boolean>();
  readonly selectResult = output<SearchSelection>();
  readonly populated = computed(() => this.groups().filter(group => group.results.length));
  ngAfterViewInit() {
    this.pointer = this.zone.runOutsideAngular(() => trackSearchPointer(this.search().nativeElement));
    this.destroy.onDestroy(() => this.pointer?.dispose());
  }
  onBlur(event: FocusEvent) {
    this.pointer?.onBlur(event.relatedTarget, () => this.zone.run(() => this.openChange.emit(false)));
  }
}
