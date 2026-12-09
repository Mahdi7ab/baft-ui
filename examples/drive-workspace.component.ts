import {NgTemplateOutlet} from '@angular/common';
import {Component, computed, ElementRef, input, linkedSignal, output, signal, viewChild} from '@angular/core';
import {BaftDataGridComponent, UiButtonComponent, UiGridColumnDirective, defaultQuery, type BaftGridSelection} from '../angular';
import {baftMenuIcons as icon} from '../shared/menu/icons';
import {driveHref, driveItemsFor, driveName, driveTitle, sampleDriveItems, type DriveItem, type DriveKind, type DriveView} from './drive-model';

const kinds: Record<DriveKind, readonly [string, string, string]> = {
  folder: ['Folder', 'پوشه', icon.folder], document: ['Document', 'سند', icon.fields],
  sheet: ['Spreadsheet', 'صفحه‌گسترده', icon.table], pdf: ['PDF', 'پی‌دی‌اف', icon.book],
};

@Component({
  selector: 'app-drive-workspace', imports: [NgTemplateOutlet, BaftDataGridComponent, UiButtonComponent, UiGridColumnDirective],
  templateUrl: './drive-workspace.component.html', styleUrl: './drive-workspace.component.css',
})
export class DriveWorkspaceComponent {
  readonly view = input<DriveView>('home');
  readonly english = input(true);
  readonly search = input('');
  readonly resetSearch = output<void>();
  protected readonly filters = signal<Partial<Record<DriveView, DriveKind | ''>>>({});
  protected readonly kind = computed(() => this.filters()[this.view()] ?? '');
  protected readonly layout = signal<'list' | 'grid'>('list');
  protected readonly items = signal<readonly DriveItem[]>(sampleDriveItems);
  protected readonly detailId = linkedSignal<DriveView, string | null>({source: this.view, computation: () => null});
  protected readonly query = linkedSignal({source: this.view, computation: () => defaultQuery()});
  protected readonly selection = linkedSignal<{view: DriveView; search: string; kind: string}, BaftGridSelection>({
    source: () => ({view: this.view(), search: this.search(), kind: this.kind()}), computation: () => ({all:false, keys:[]})});
  protected readonly typeControl = viewChild<ElementRef<HTMLSelectElement>>('type');
  protected readonly newButton = viewChild<ElementRef<HTMLButtonElement>>('newButton');
  protected readonly creating = linkedSignal({source: this.view, computation: () => false});
  protected readonly message = linkedSignal({source: this.view, computation: () => ''});
  protected readonly icons = icon;
  protected readonly shortcuts = ['my-drive', 'shared', 'starred'] as const;
  protected readonly kindKeys = Object.keys(kinds) as DriveKind[];
  protected readonly locale = computed(() => this.english() ? 'en' : 'fa');
  protected readonly viewItems = computed(() => driveItemsFor(this.view(), this.items()));
  protected readonly rows = computed(() => {
    const term = this.search().trim().toLocaleLowerCase(this.locale());
    const kind = this.kind();
    return this.viewItems().filter(item => (!kind || item.kind === kind) && (!term ||
      [item.en, item.fa, this.kindName(item.kind)].some(value => value.toLocaleLowerCase(this.locale()).includes(term))))
      .map(item => ({...item, name: driveName(item, this.english()), owner: this.owner(item)}));
  });
  protected readonly selected = computed(() => this.rows().find(item => item.id === this.detailId()));
  protected readonly used = computed(() => this.items().reduce((sum, item) => sum + item.size, 0));
  protected readonly quota = 15 * 1024;
  protected readonly rowKey = (row: DriveItem) => row.id;
  protected readonly href = driveHref;
  protected readonly showCreate = computed(() => this.view() === 'home' || this.view() === 'my-drive');
  private nextId = 0;

  protected t(en: string, fa: string) { return this.english() ? en : fa; }
  protected kindName(kind: DriveKind) { return kinds[kind][this.english() ? 0 : 1]; }
  protected kindIcon(kind: DriveKind) { return kinds[kind][2]; }
  protected title(view: DriveView) { return driveTitle(view, this.english()); }
  protected owner(item: DriveItem) { return item.location === 'shared' ? this.t('Studio team', 'تیم استودیو') : this.t('Me', 'من'); }
  protected date(value: string) { return new Intl.DateTimeFormat(this.locale(), {dateStyle:'medium', timeZone:'UTC'}).format(new Date(value)); }
  protected size(value: number) { return `${(value / 1024).toLocaleString(this.locale(), {maximumFractionDigits:2})} ${this.t('MB', 'مگابایت')}`; }
  protected toggleCreate() { this.creating.update(open => !open); }
  protected setKind(value: string) { this.filters.update(filters => ({...filters, [this.view()]: value as DriveKind | ''})); }
  protected showDetails(id: string) { this.detailId.update(current => current === id ? null : id); }
  protected toggleStar(item: DriveItem) {
    if (item.starred && this.view() === 'starred') this.typeControl()?.nativeElement.focus();
    this.update(item.id, {starred: !item.starred});
    this.message.set(item.starred ? this.t('Star removed.', 'ستاره برداشته شد.') : this.t('Added to Starred.', 'به ستاره‌دارها اضافه شد.'));
  }
  protected move(item: DriveItem, state?: DriveItem['state']) {
    this.typeControl()?.nativeElement.focus();
    this.update(item.id, {state});
    this.selection.set({all:false, keys:[]});
    this.detailId.set(null);
    this.message.set(state === 'trash' ? this.t('Moved to Trash.', 'به زباله‌دان منتقل شد.') : this.t('Restored.', 'بازگردانده شد.'));
  }
  protected createFolder(event: SubmitEvent, rawName: string) {
    event.preventDefault();
    const name = rawName.trim();
    if (!name) return;
    this.items.update(items => [...items, {id:`folder-${++this.nextId}`, en:name, fa:name,
      kind:'folder', location:'mine', modified:new Date().toISOString().slice(0,10), size:0, recent:true}]);
    this.setKind('');
    this.newButton()?.nativeElement.focus();
    this.creating.set(false);
    this.message.set(this.t('Sample folder created in My Drive.', 'پوشهٔ آزمایشی در درایو من ساخته شد.'));
  }
  protected reset() {
    this.resetSearch.emit();
    this.items.set(sampleDriveItems); this.filters.set({}); this.query.set(defaultQuery()); this.selection.set({all:false, keys:[]}); this.layout.set('list'); this.detailId.set(null); this.creating.set(false);
    this.message.set(this.t('Sample files restored.', 'فایل‌های آزمایشی بازنشانی شدند.'));
  }
  private update(id: string, patch: Partial<DriveItem>) {
    this.items.update(items => items.map(item => item.id === id ? {...item, ...patch} : item));
  }
}
