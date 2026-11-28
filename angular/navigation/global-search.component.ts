import { ChangeDetectionStrategy, Component, input, output, computed } from '@angular/core';
export interface SearchResult { id: string; label: string; detail?: string; value?: string; }
export interface SearchGroup { id: string; label: string; results: readonly SearchResult[]; }
export interface SearchSelection { groupId: string; result: SearchResult; }
@Component({
  selector: 'app-global-search', standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section role="search" class="ui-nav" [attr.aria-label]="label()" (keydown.escape)="openChange.emit(false)" (focusout)="onBlur($event)">
      <div class="ui-nav-row"><input #field type="search" [attr.aria-label]="label()" [placeholder]="label()" [value]="query()"
        (focus)="openChange.emit(true)" (input)="queryChange.emit(field.value); openChange.emit(true)">
        @if (query()) { <button type="button" (click)="queryChange.emit('')">{{ clearLabel() }}</button> }
      </div>
      @if (open()) { <div class="ui-nav-panel ui-nav-stack">
        @if (loading()) { <p role="status">{{ loadingLabel() }}</p> } @else if (!query().trim()) { <p>{{ prompt() }}</p> } @else {
          @for (g of populated(); track g.id) { <section class="ui-nav-stack"><strong>{{ g.label }}</strong>
            @for (result of g.results; track result.id) { <button type="button" (click)="selectResult.emit({groupId:g.id, result})">
              {{ result.label }}<small>{{ result.detail }} {{ result.value }}</small></button> }
          </section> } @empty { <p role="status">{{ emptyLabel() }}</p> }
        }
      </div> }
    </section>
  `,
})
export class UiGlobalSearchComponent {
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
  onBlur(event: FocusEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) this.openChange.emit(false);
  }}
