import {afterRenderEffect, ChangeDetectionStrategy, Component, DestroyRef, effect, ElementRef, inject, input, output, signal, viewChild} from '@angular/core';
import {commandPaletteKey, commandPaletteModel, isCommandPaletteEscape, syncCommandDialog, type BaftCommand} from '../shared/command-palette';
export type {BaftCommand} from '../shared/command-palette';

@Component({selector: 'baft-command-palette', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <dialog #dialog class="bf-command" [attr.lang]="locale()" [attr.dir]="dir() || null" [attr.aria-label]="label()"
    (cancel)="$event.preventDefault(); openChange.emit(false)" (keydown)="key($event, dialog)">
    <header><h2>{{label()}}</h2><button type="button" (click)="openChange.emit(false)">{{m.text.close}}</button></header>
    <label class="bf-command__search">{{m.text.search}}<input type="search" autocomplete="off" [value]="query()" (input)="query.set($any($event.target).value)"/></label>
    @if (m.error || !m.items.length) {<p role="status">{{m.error || m.text.empty}}</p>} @else {
      <ul class="bf-command__list">@for (c of m.items; track c.id) {<li><button type="button" [attr.data-command-id]="c.id"
        [disabled]="!!c.disabled" (click)="choose(c.id)"><span>{{c.label}}</span>@if (c.group) {<small>{{c.group}}</small>}</button></li>}</ul>
    }
  </dialog>`})
export class BaftCommandPaletteComponent {
  readonly label = input.required<string>(); readonly commands = input.required<readonly BaftCommand[]>();
  readonly open = input(false); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  readonly openChange = output<boolean>(); readonly commandSelect = output<string>();
  protected readonly query = signal('');
  protected readonly model = () => commandPaletteModel(this.commands(), this.query(), this.locale());
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  constructor() {
    let element: HTMLDialogElement | undefined;
    effect(() => {if (!this.open()) this.query.set('');});
    afterRenderEffect(() => {element = this.dialog().nativeElement; syncCommandDialog(element, this.open());});
    inject(DestroyRef).onDestroy(() => {if (element) syncCommandDialog(element, false);});
  }
  protected choose(id: string) {this.commandSelect.emit(id); this.openChange.emit(false);}
  protected key(event: KeyboardEvent, dialog: HTMLDialogElement) {
    if (isCommandPaletteEscape(event)) {event.preventDefault(); this.openChange.emit(false); return;}
    const id = commandPaletteKey(event, dialog); if (id) this.choose(id);
  }
}
