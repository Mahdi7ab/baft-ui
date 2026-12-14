import {NgTemplateOutlet} from '@angular/common';
import {afterNextRender, Component, computed, effect, ElementRef, inject, Injector, input, linkedSignal, output, signal, untracked, viewChild} from '@angular/core';
import {BaftDataGridComponent, UiButtonComponent, UiGridColumnDirective, defaultQuery, type BaftGridSelection} from '../angular';
import {baftMenuIcons as icon} from '../shared/menu/icons';
import {activeDriveItems, driveAncestors, driveFolderHref, driveHref, driveItemsFor, driveName, driveTitle, sampleDriveItems, type DriveItem, type DriveKind, type DriveView} from './drive-model';

const alertsKey = 'baft.drive.desktop-alerts';
type AlertChoice = 'ask' | 'off' | 'on';

function initialAlertChoice(): AlertChoice {
  try {
    const stored = localStorage.getItem(alertsKey);
    if (stored === 'off' || stored === 'on') return stored;
  } catch { /* Storage is optional. */ }
  return 'ask';
}

const kinds: Record<DriveKind, readonly [string, string, string]> = {
  folder: ['Folder', 'پوشه', icon.folder], document: ['Document', 'سند', icon.fields],
  sheet: ['Spreadsheet', 'صفحه‌گسترده', icon.table], pdf: ['PDF', 'پی‌دی‌اف', icon.book],
};

@Component({
  selector: 'app-drive-workspace',
  host: {'(document:pointerdown)': 'dismissOutside($event)', '(window:resize)': 'closeActions(true)'}, imports: [NgTemplateOutlet, BaftDataGridComponent, UiButtonComponent, UiGridColumnDirective],
  templateUrl: './drive-workspace.component.html', styleUrl: './drive-workspace.component.css',
})
export class DriveWorkspaceComponent {
  readonly view = input<DriveView>('home');
  readonly folder = input<string>();
  readonly english = input(true);
  readonly search = input('');
  readonly resetSearch = output<void>();
  protected readonly filters = signal<Partial<Record<DriveView, DriveKind | ''>>>({});
  protected readonly kind = computed(() => this.filters()[this.view()] ?? '');
  protected readonly layout = signal<'list' | 'grid'>('list');
  protected readonly items = signal<readonly DriveItem[]>(sampleDriveItems);
  protected readonly scope = computed(() => ({view:this.view(), folder:this.folder()}));
  protected readonly detailId = linkedSignal({source: this.scope, computation: (): string | null => null});
  protected readonly previewId = linkedSignal({source: this.scope, computation: (): string | null => null});
  protected readonly confirmingDelete = linkedSignal({source: this.detailId, computation: () => false});
  protected readonly query = linkedSignal({source: this.scope, computation: () => defaultQuery()});
  protected readonly selection = linkedSignal<{view: DriveView; folder?: string; search: string; kind: string}, BaftGridSelection>({
    source: () => ({...this.scope(), search: this.search(), kind: this.kind()}), computation: () => ({all:false, keys:[]})});
  protected readonly typeControl = viewChild<ElementRef<HTMLSelectElement>>('type');
  protected readonly newButton = viewChild('newButton', {read: ElementRef<HTMLButtonElement>});
  protected readonly creating = linkedSignal({source: this.scope, computation: () => false});
  protected readonly desktopSupported = typeof window !== 'undefined' && window.isSecureContext && typeof window.Notification === 'function';
  protected readonly alertChoice = signal(initialAlertChoice());
  protected readonly requestingAlerts = signal(false);
  protected readonly notificationSettings = viewChild('notificationSettings', {read: ElementRef<HTMLButtonElement>});
  protected readonly enableAlertsButton = viewChild<ElementRef<HTMLButtonElement>>('enableAlertsButton');
  protected readonly message = linkedSignal({source: this.scope, computation: () => ''});
  protected readonly icons = icon;
  protected readonly shortcuts = ['my-drive', 'shared', 'starred'] as const;
  protected readonly kindKeys = Object.keys(kinds) as DriveKind[];
  protected readonly locale = computed(() => this.english() ? 'en' : 'fa');
  protected readonly term = computed(() => this.search().trim().toLocaleLowerCase(this.locale()));
  protected readonly active = computed(() => activeDriveItems(this.items()));
  protected readonly currentFolder = computed(() => this.active().find(item => item.id === this.folder() && item.kind === 'folder' &&
    item.location === (this.view() === 'computers' ? 'computer' : 'mine')));
  protected readonly path = computed(() => {
    const folder = this.currentFolder();
    return folder ? [...driveAncestors(folder, this.items()), folder] : [];
  });
  protected readonly unavailable = computed(() => !!this.folder() && !this.currentFolder() && !this.term());
  protected readonly folderHref = driveFolderHref;
  protected readonly name = driveName;
  protected readonly viewItems = computed(() => {
    const view = this.view();
    return this.term() && view !== 'trash' && view !== 'spam' ? this.active() : driveItemsFor(view, this.items(), this.folder());
  });
  protected readonly rows = computed(() => {
    const term = this.term();
    const kind = this.kind();
    return this.viewItems().filter(item => (!kind || item.kind === kind) && (!term ||
      [item.en, item.fa, this.kindName(item.kind)].some(value => value.toLocaleLowerCase(this.locale()).includes(term))))
      .map(item => ({...item, name: driveName(item, this.english()), owner: this.owner(item)}));
  });
  private readonly menuAnchor = signal<{id: string; trigger: HTMLButtonElement} | null>(null);
  protected readonly menuId = computed(() => this.menuAnchor()?.id);
  protected readonly actionMenu = viewChild<ElementRef<HTMLElement>>('actionMenu');
  private readonly confirmDeleteButton = viewChild<ElementRef<HTMLButtonElement>>('confirmDeleteButton');
  protected readonly menuActions = computed(() => {
    const item = this.rows().find(row => row.id === this.menuId());
    if (!item) return [];
    const trash = 'M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 3v7m4-7v7';
    const details = {label: this.t('View details', 'نمایش جزئیات'), icon: icon.info, run: () => this.revealDetails(item.id)};
    if (item.state) return [details,
      {label: item.state === 'spam' ? this.t('Not spam', 'هرزنامه نیست') : this.t('Restore', 'بازگردانی'), icon: icon.reset, run: () => this.move(item)},
      {label: this.t('Delete forever', 'حذف برای همیشه'), icon: trash, run: () => this.revealDetails(item.id, true)},
    ];
    return [
      {label: this.t('Open', 'باز کردن'), icon: icon.play, run: () => {
        this.open(item);
        if (item.kind === 'folder') window.location.hash = this.folderHref(item);
      }},
      {label: item.starred ? this.t('Remove star', 'برداشتن ستاره') : this.t('Add star', 'ستاره‌دار کردن'), icon: icon.star, run: () => this.toggleStar(item)},
      details,
      ...(item.location === 'shared' ? [{label: this.t('Report spam', 'گزارش هرزنامه'), icon: icon.warning, run: () => this.move(item, 'spam')}] : []),
      {label: this.t('Move to Trash', 'انتقال به زباله‌دان'), icon: trash, run: () => this.move(item, 'trash')},
    ];
  });
  protected readonly selected = computed(() => this.rows().find(item => item.id === this.detailId()));
  protected readonly used = computed(() => this.items().reduce((sum, item) => sum + item.size, 0));
  protected readonly quota = 15 * 1024;
  protected readonly rowKey = (row: DriveItem) => row.id;
  protected readonly href = driveHref;
  protected readonly showCreate = computed(() => !this.term() && !this.unavailable() && (this.view() === 'home' || this.view() === 'my-drive'));
  protected readonly detailHeading = viewChild<ElementRef<HTMLHeadingElement>>('detailHeading');
  private readonly injector = inject(Injector);
  private nextId = 0;

  constructor() {
    effect(() => {
      // A filter, route or layout change must not leave the menu on a stale item.
      this.scope(); this.search(); this.kind(); this.layout(); this.english(); this.query();
      untracked(() => this.closeActions());
    });
  }

  protected toggleActions(item: DriveItem, trigger: HTMLButtonElement, last = false) {
    const menu = this.actionMenu()?.nativeElement;
    if (!menu) return;
    const sameTrigger = this.menuAnchor()?.trigger === trigger;
    this.closeActions();
    if (sameTrigger) { trigger.focus(); return; }
    const anchor = {id: item.id, trigger};
    this.menuAnchor.set(anchor);
    afterNextRender(() => {
      if (this.menuAnchor() !== anchor || !trigger.isConnected) return;
      menu.style.maxHeight = '';
      menu.showPopover();
      this.positionActions(menu, trigger);
      const entries = this.actionEntries(menu);
      entries[last ? entries.length - 1 : 0]?.focus({preventScroll:true});
    }, {injector:this.injector});
  }
  private positionActions(menu: HTMLElement, trigger: HTMLButtonElement) {
    const rect = trigger.getBoundingClientRect();
    const {clientWidth: width, clientHeight: height} = document.documentElement;
    const gap = 4, padding = 8;
    const below = height - rect.bottom - gap - padding;
    const above = rect.top - gap - padding;
    const opensAbove = menu.offsetHeight > below && above > below;
    menu.style.maxHeight = Math.max(0, opensAbove ? above : below) + 'px';
    const left = this.english() ? rect.right - menu.offsetWidth : rect.left;
    menu.style.left = Math.max(padding, Math.min(left, width - menu.offsetWidth - padding)) + 'px';
    menu.style.top = (opensAbove ? rect.top - gap - menu.offsetHeight : rect.bottom + gap) + 'px';
  }
  protected dismissOutside(event: PointerEvent) {
    const anchor = this.menuAnchor();
    const target = event.target as Node;
    if (anchor && !anchor.trigger.contains(target) && !this.actionMenu()?.nativeElement.contains(target)) this.closeActions();
  }
  protected closeActions(restoreFocus = false) {
    const trigger = this.menuAnchor()?.trigger;
    if (!trigger) return;
    const menu = this.actionMenu()?.nativeElement;
    if (menu?.matches(':popover-open')) menu.hidePopover();
    this.menuAnchor.set(null);
    if (restoreFocus && trigger.isConnected) trigger.focus({preventScroll:true});
  }
  protected actionsKey(event: KeyboardEvent, menu: HTMLElement) {
    if (event.key === 'Escape' || event.key === 'Tab') {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); }
      this.closeActions(true);
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const entries = this.actionEntries(menu);
    const current = entries.indexOf(event.target as HTMLButtonElement);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? entries.length - 1 :
      (current + (event.key === 'ArrowDown' ? 1 : -1) + entries.length) % entries.length;
    entries[next]?.focus();
  }
  private actionEntries(menu: HTMLElement) { return Array.from(menu.querySelectorAll<HTMLButtonElement>('[role=menuitem]')); }
  protected runAction(run: () => void) { this.closeActions(true); run(); }

  protected t(en: string, fa: string) { return this.english() ? en : fa; }
  protected kindName(kind: DriveKind) { return kinds[kind][this.english() ? 0 : 1]; }
  protected kindIcon(kind: DriveKind) { return kinds[kind][2]; }
  protected title(view: DriveView) { return driveTitle(view, this.english()); }
  protected owner(item: DriveItem) { return item.location === 'shared' ? this.t('Studio team', 'تیم استودیو') : this.t('Me', 'من'); }
  protected date(value?: string) { if (!value) return ''; return new Intl.DateTimeFormat(this.locale(), {dateStyle:'medium', timeZone:'UTC'}).format(new Date(value)); }
  protected size(value: number) { return `${(value / 1024).toLocaleString(this.locale(), {maximumFractionDigits:2})} ${this.t('MB', 'مگابایت')}`; }
  protected toggleCreate() { this.creating.update(open => !open); }
  protected setKind(value: string) { this.filters.update(filters => ({...filters, [this.view()]: value as DriveKind | ''})); }
  protected open(item: DriveItem) {
    if (item.kind === 'folder') { this.resetSearch.emit(); return; }
    this.detailId.set(item.id);
    this.previewId.set(item.id);
    afterNextRender(() => this.detailHeading()?.nativeElement.focus(), {injector:this.injector});
    this.update(item.id, {openedAt: new Date().toISOString()});
    this.message.set(this.t('Sample preview opened. Added to Recent.', 'پیش‌نمایش نمونه باز شد و به موارد اخیر اضافه شد.'));
  }
  protected deleteSample(item: DriveItem) {
    if (!item.state || !this.confirmingDelete()) return;
    this.typeControl()?.nativeElement.focus();
    this.items.update(items => items.filter(entry => entry.id !== item.id && !driveAncestors(entry, items).some(parent => parent.id === item.id)));
    this.detailId.set(null);
    this.previewId.set(null);
    this.selection.set({all:false, keys:[]});
    this.message.set(this.t('Sample permanently deleted.', 'نمونه برای همیشه حذف شد.'));
  }
  private revealDetails(id: string, confirm = false) {
    this.previewId.set(null);
    this.detailId.set(id);
    this.confirmingDelete.set(confirm);
    afterNextRender(() => {
      const target = confirm ? this.confirmDeleteButton() : this.detailHeading();
      target?.nativeElement.focus();
    }, {injector:this.injector});
  }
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
    this.previewId.set(null);
    this.notify(state === 'trash' ? this.t('Moved to Trash.', 'به زباله‌دان منتقل شد.') : state === 'spam' ? this.t('Reported as spam.', 'به هرزنامه منتقل شد.') : this.t('Restored.', 'بازگردانده شد.'));
  }
  protected createFolder(event: SubmitEvent, rawName: string) {
    event.preventDefault();
    const name = rawName.trim();
    if (!name) return;
    this.items.update(items => [...items, {id:`folder-${++this.nextId}`, en:name, fa:name,
      kind:'folder', location:'mine', parent:this.currentFolder()?.id, modified:new Date().toISOString().slice(0,10), size:0}]);
    this.setKind('');
    this.newButton()?.nativeElement.focus();
    this.creating.set(false);
    this.notify(this.t('Sample folder created.', 'پوشهٔ آزمایشی ساخته شد.'));
  }
  protected reset() {
    this.closeActions();
    this.resetSearch.emit();
    this.items.set(sampleDriveItems); this.filters.set({}); this.query.set(defaultQuery()); this.selection.set({all:false, keys:[]}); this.layout.set('list'); this.detailId.set(null); this.previewId.set(null); this.creating.set(false);
    this.message.set(this.t('Sample files restored.', 'فایل‌های آزمایشی بازنشانی شدند.'));
  }
  protected dismissAlerts() { this.setAlertChoice('off'); this.focusAlertSettings(); }
  protected openAlertSettings() {
    if (this.alertChoice() === 'on') {
      this.setAlertChoice('off');
      this.message.set(this.t('Desktop notifications turned off for the demo.', 'اعلان‌های دسکتاپ برای دمو خاموش شد.'));
      return;
    }
    if (this.alertChoice() === 'ask') {
      this.enableAlertsButton()?.nativeElement.focus();
      return;
    }
    this.alertChoice.set('ask');
    afterNextRender(() => this.enableAlertsButton()?.nativeElement.focus(), {injector:this.injector});
  }
  protected async enableAlerts() {
    if (!this.desktopSupported || this.requestingAlerts()) return;
    this.requestingAlerts.set(true);
    try {
      if (await window.Notification.requestPermission() === 'granted') {
        this.setAlertChoice('on');
        this.notify(this.t('Desktop notifications are on for the demo.', 'اعلان‌های دسکتاپ برای دمو روشن شد.'));
        return;
      }
      this.alertsUnavailable();
    } catch { this.alertsUnavailable(); }
    finally { this.requestingAlerts.set(false); this.focusAlertSettings(); }
  }
  private alertsUnavailable() {
    this.setAlertChoice('off');
    this.message.set(this.t('Desktop notifications are unavailable. Updates still appear here.', 'اعلان دسکتاپ در دسترس نیست؛ پیام‌ها همچنان اینجا نمایش داده می‌شوند.'));
  }
  private focusAlertSettings() {
    this.notificationSettings()?.nativeElement.focus();
  }
  private setAlertChoice(choice: AlertChoice) {
    this.alertChoice.set(choice);
    try { localStorage.setItem(alertsKey, choice); } catch { /* Still usable without storage. */ }
  }
  private notify(text: string) {
    this.message.set(text);
    if (!this.desktopSupported || this.alertChoice() !== 'on' || window.Notification.permission !== 'granted') return;
    try {
      new window.Notification(this.t('Baft Drive demo', 'دموی درایو بافت'), {body:text, lang:this.locale(), dir:this.english() ? 'ltr' : 'rtl', tag:'baft-drive-demo'});
    } catch { /* Keep the same update available in the live region if desktop delivery fails. */ }
  }
  private update(id: string, patch: Partial<DriveItem>) {
    this.items.update(items => items.map(item => item.id === id ? {...item, ...patch} : item));
  }
}
