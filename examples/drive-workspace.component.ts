import {NgTemplateOutlet} from '@angular/common';
import {afterNextRender, Component, computed, effect, ElementRef, inject, Injector, input, linkedSignal, output, signal, untracked, viewChild} from '@angular/core';
import {BaftDataGridComponent, BaftDialogComponent, UiButtonComponent, UiGridColumnDirective, defaultQuery, type BaftGridSelection} from '../angular';
import {baftMenuIcons as icon} from '../shared/menu/icons';
import {activeDriveItems, driveAncestors, driveFolderHref, driveHref, driveItemsFor, driveName, driveTitle, sampleDriveItems, type DriveItem, type DriveKind, type DriveView} from './drive-model';

const alertsKey = 'baft.drive.desktop-alerts';
type DriveDialog = {kind: 'details' | 'preview' | 'delete'; id: string} | {kind: 'result'; text: string};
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
  host: {'(document:pointerdown)': 'dismissOutside($event)', '(window:resize)': 'closeActions(true)'}, imports: [NgTemplateOutlet, BaftDataGridComponent, BaftDialogComponent, UiButtonComponent, UiGridColumnDirective],
  templateUrl: './drive-workspace.component.html', styleUrl: './drive-workspace.component.css',
})
export class DriveWorkspaceComponent {
  readonly view = input<DriveView>('home');
  readonly folder = input<string>();
  readonly english = input(true);
  readonly search = input('');
  readonly createRequest = input(0);
  private lastCreateRequest = 0;
  readonly resetSearch = output<void>();
  protected readonly filters = linkedSignal({source: () => this.view(), computation: (): Record<string, string[]> => ({})});
  protected readonly hasFilters = computed(() => Object.values(this.filters()).some(values => values.length));
  protected readonly filterGroups = computed(() => [
    {key:'type', label:this.t('Type','نوع'), options:this.kindKeys.map(value => ({value, label:this.kindName(value)}))},
    {key:'people', label:this.t('People','افراد'), options:[{value:'me',label:this.t('Me','من')},{value:'team',label:this.t('Studio team','تیم استودیو')}]},
    {key:'modified', label:this.t('Modified','آخرین تغییر'), options:[...new Set(this.viewItems().map(item => item.modified))].sort().reverse().map(value => ({value,label:this.date(value)}))},
    {key:'source', label:this.t('Source','منبع'), options:[{value:'mine',label:this.t('My Drive','درایو من')},{value:'shared',label:this.t('Shared with me','هم‌رسانی‌شده با من')},{value:'computer',label:this.t('Computers','رایانه‌ها')}]},
  ]);
  protected toggleFilter(key: string, value: string) {
    this.filters.update(filters => {
      const selected = filters[key] ?? [];
      return {...filters, [key]:selected.includes(value) ? selected.filter(x => x !== value) : [...selected,value]};
    });
  }
  protected readonly layout = signal<'list' | 'grid'>('list');
  protected readonly items = signal<readonly DriveItem[]>(sampleDriveItems);
  protected readonly scope = computed(() => ({view:this.view(), folder:this.folder()}));
  protected readonly dialog = linkedSignal({source: this.scope, computation: (): DriveDialog | null => null});
  private dialogOpener: HTMLElement | null = null;
  private readonly dismissDialogButton = viewChild<ElementRef<HTMLButtonElement>>('dismissDialogButton');
  protected readonly query = linkedSignal({source: this.scope, computation: () => defaultQuery()});
  protected readonly selection = linkedSignal<{view: DriveView; folder?: string; search: string; kind: string}, BaftGridSelection>({
    source: () => ({...this.scope(), search: this.search(), kind: JSON.stringify(this.filters())}), computation: () => ({all:false, keys:[]})});
  protected readonly typeControl = viewChild<ElementRef<HTMLElement>>('type');
  private readonly folderInput = viewChild<ElementRef<HTMLInputElement>>('folder');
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
    const filters = this.filters();
    const matches = (key: string, value: string) => !filters[key]?.length || filters[key].includes(value);
    return this.viewItems().filter(item => matches('type', item.kind) && matches('source', item.location) &&
      matches('people', item.location === 'shared' ? 'team' : 'me') && matches('modified', item.modified) && (!term ||
      [item.en, item.fa, this.kindName(item.kind)].some(value => value.toLocaleLowerCase(this.locale()).includes(term))))
      .map(item => ({...item, name: driveName(item, this.english()), owner: this.owner(item)}));
  });
  private readonly menuAnchor = signal<{id: string; trigger: HTMLButtonElement; context: string} | null>(null);
  protected readonly menuId = computed(() => this.menuAnchor()?.id);
  protected readonly actionMenu = viewChild<ElementRef<HTMLElement>>('actionMenu');
  protected readonly menuActions = computed(() => {
    const item = this.rows().find(row => row.id === this.menuId());
    if (!item) return [];
    const trash = 'M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 3v7m4-7v7';
    const details = {label: this.t('View details', 'نمایش جزئیات'), icon: icon.info, run: () => this.showDriveDialog({kind:'details', id:item.id})};
    if (item.state) return [details,
      {label: item.state === 'spam' ? this.t('Not spam', 'هرزنامه نیست') : this.t('Restore', 'بازگردانی'), icon: icon.reset, run: () => this.move(item)},
      {label: this.t('Delete forever', 'حذف برای همیشه'), icon: trash, run: () => this.confirmDelete(item)},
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
  protected readonly dialogItem = computed(() => {
    const dialog = this.dialog();
    return dialog && 'id' in dialog ? this.items().find(item => item.id === dialog.id) : undefined;
  });
  protected readonly dialogHeading = computed(() => {
    const dialog = this.dialog();
    if (dialog?.kind === 'result') return this.t('File action completed', 'عملیات فایل انجام شد');
    if (dialog?.kind === 'delete') return this.t('Delete sample forever?', 'نمونه برای همیشه حذف شود؟');
    const item = this.dialogItem();
    return item ? driveName(item, this.english()) : '';
  });
  protected readonly used = computed(() => this.items().reduce((sum, item) => sum + item.size, 0));
  protected readonly quota = 15 * 1024;
  protected readonly rowKey = (row: DriveItem) => row.id;
  protected readonly href = driveHref;
  protected readonly showCreate = computed(() => !this.term() && !this.unavailable() && (this.view() === 'home' || this.view() === 'my-drive'));
  private readonly injector = inject(Injector);
  private nextId = 0;

  constructor() {
    effect(() => {
      const request = this.createRequest();
      if (request === this.lastCreateRequest) return;
      this.lastCreateRequest = request;
      untracked(() => { if (this.showCreate()) this.toggleCreate(); });
    });
    effect(() => {
      // A filter, route or layout change must not leave the menu on a stale item.
      const context = this.actionContext();
      untracked(() => {
        const anchor = this.menuAnchor();
        if (anchor && anchor.context !== context) this.closeActions();
      });
    });
  }

  private actionContext() {
    return JSON.stringify([this.view(), this.folder(), this.search(), this.filters(), this.layout(), this.english(), this.query()]);
  }

  protected toggleActions(item: DriveItem, trigger: HTMLButtonElement, last = false) {
    const menu = this.actionMenu()?.nativeElement;
    if (!menu) return;
    const sameTrigger = this.menuAnchor()?.trigger === trigger;
    this.closeActions();
    if (sameTrigger) { trigger.focus(); return; }
    const anchor = {id: item.id, trigger, context: this.actionContext()};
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
  protected toggleCreate() {
    this.creating.update(open => !open);
    if (this.creating()) afterNextRender(() => this.folderInput()?.nativeElement.focus(), {injector:this.injector});
  }
  protected open(item: DriveItem, opener?: HTMLButtonElement) {
    if (item.kind === 'folder') { this.resetSearch.emit(); return; }
    this.showDriveDialog({kind:'preview', id:item.id}, opener);
    this.update(item.id, {openedAt: new Date().toISOString()});
  }
  private showDriveDialog(dialog: DriveDialog, opener?: HTMLElement) {
    const replacing = !!this.dialog();
    if (!replacing) this.dialogOpener = opener ?? document.activeElement as HTMLElement | null;
    this.dialog.set(dialog);
    if (replacing) afterNextRender(() => this.dismissDialogButton()?.nativeElement.focus(), {injector:this.injector});
  }
  protected dismissDriveDialog() {
    const opener = this.dialogOpener;
    const closing = this.dismissDialogButton()?.nativeElement.closest('dialog');
    const doc = closing?.ownerDocument ?? document;
    this.dialogOpener = null;
    // Release the native modal immediately so a subsequent interaction can receive focus.
    closing?.close();
    this.dialog.set(null);
    afterNextRender(() => {
      const active = doc.activeElement;
      if (!this.dialog() && (active === doc.body || active === closing || (active && closing?.contains(active)))) {
        (opener?.isConnected ? opener : this.typeControl()?.nativeElement)?.focus({preventScroll:true});
      }
    }, {injector:this.injector});
  }
  protected confirmDelete(item: DriveItem) {
    if (item.state) this.showDriveDialog({kind:'delete', id:item.id});
  }
  protected deleteSample(item: DriveItem) {
    const dialog = this.dialog();
    if (!item.state || dialog?.kind !== 'delete' || dialog.id !== item.id) return;
    this.items.update(items => items.filter(entry => entry.id !== item.id && !driveAncestors(entry, items).some(parent => parent.id === item.id)));
    this.selection.set({all:false, keys:[]});
    this.showDriveDialog({kind:'result', text:this.t('Sample permanently deleted.', 'نمونه برای همیشه حذف شد.')});
  }
  protected toggleStar(item: DriveItem) {
    this.update(item.id, {starred: !item.starred});
    this.showDriveDialog({kind:'result', text:item.starred ? this.t('Star removed.', 'ستاره برداشته شد.') : this.t('Added to Starred.', 'به ستاره‌دارها اضافه شد.')});
  }
  protected move(item: DriveItem, state?: DriveItem['state']) {
    this.update(item.id, {state});
    this.selection.set({all:false, keys:[]});
    const text = state === 'trash' ? this.t('Moved to Trash.', 'به زباله‌دان منتقل شد.') : state === 'spam'
      ? this.t('Reported as spam.', 'به هرزنامه منتقل شد.') : this.t('Restored.', 'بازگردانده شد.');
    this.showDriveDialog({kind:'result', text});
    this.notifyDesktop(text);
  }
  protected createFolder(event: SubmitEvent, rawName: string) {
    event.preventDefault();
    const name = rawName.trim();
    if (!name) return;
    this.items.update(items => [...items, {id:`folder-${++this.nextId}`, en:name, fa:name,
      kind:'folder', location:'mine', parent:this.currentFolder()?.id, modified:new Date().toISOString().slice(0,10), size:0}]);
    this.filters.set({});
    this.typeControl()?.nativeElement.focus();
    this.creating.set(false);
    this.notify(this.t('Sample folder created.', 'پوشهٔ آزمایشی ساخته شد.'));
  }
  protected reset() {
    this.closeActions();
    this.resetSearch.emit();
    this.items.set(sampleDriveItems); this.filters.set({}); this.query.set(defaultQuery()); this.selection.set({all:false, keys:[]}); this.layout.set('list'); this.dialog.set(null); this.creating.set(false);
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
    this.notifyDesktop(text);
  }
  private notifyDesktop(text: string) {
    if (!this.desktopSupported || this.alertChoice() !== 'on' || window.Notification.permission !== 'granted') return;
    try {
      new window.Notification(this.t('Baft Drive demo', 'دموی درایو بافت'), {body:text, lang:this.locale(), dir:this.english() ? 'ltr' : 'rtl', tag:'baft-drive-demo'});
    } catch { /* Keep the same update available in the web UI if desktop delivery fails. */ }
  }
  private update(id: string, patch: Partial<DriveItem>) {
    this.items.update(items => items.map(item => item.id === id ? {...item, ...patch} : item));
  }
}
