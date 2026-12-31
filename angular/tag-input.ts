import {Component, ElementRef, forwardRef, Input, input, output, signal, viewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR, type ControlValueAccessor} from '@angular/forms';
import {addTags, focusAfterTagRemoval, observeTagInputDeparture, tagLabels, type TagIssue} from '../shared/tag-input';
import {injectBaftId} from './utilities/id';

@Component({selector: 'baft-tag-input', standalone: true,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftTagInputComponent), multi: true}],
  template: `@let t = labels(); <div #root class="bf-tag-input">
    <label>{{label()}}<input #entry [value]="draft()" [disabled]="disabled() || formDisabled()"
      [attr.aria-invalid]="issue() ? 'true' : null" [attr.aria-describedby]="id + '-hint' + (issue() ? ' ' + id + '-issue' : '')"
      (input)="edit($event)" (keydown)="key($event)"/></label>
    <div class="bf-tag-actions"><button type="button" [disabled]="disabled() || formDisabled() || !draft().trim()" (click)="add()">{{t.add}}</button></div>
    <span [id]="id + '-hint'" class="bf-tag-hint">{{t.hint}}</span><span [id]="id + '-issue'" class="bf-tag-issue" role="status">{{issue() ? t[issue()!] : ''}}</span>
    @if (state().length) { <ul class="bf-tag-list">@for (tag of state(); track $index; let i = $index) {
      <li><bdi>{{tag}}</bdi><button type="button" data-tag-remove [disabled]="disabled() || formDisabled()" [attr.aria-label]="t.remove + ' ' + tag" (click)="remove(i, $event)">
        <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8m0-8-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>
      </button></li>
    }</ul> }
  </div>`})
export class BaftTagInputComponent implements ControlValueAccessor {
  protected readonly id = injectBaftId('bf-tag-');
  readonly label = input.required<string>(); readonly maxTags = input(20); readonly locale = input('fa'); readonly disabled = input(false);
  readonly commitOnBlur = input(true);
  readonly valueChange = output<string[]>();
  protected readonly state = signal<readonly string[]>([]); protected readonly draft = signal(''); protected readonly issue = signal<TagIssue>(null);
  protected readonly formDisabled = signal(false); protected readonly entry = viewChild.required<ElementRef<HTMLInputElement>>('entry');
  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');
  private stopDeparture?: () => void;
  ngAfterViewInit() {
    const root = this.root().nativeElement;
    this.stopDeparture = observeTagInputDeparture(root, () => this.leave());
  }
  ngOnDestroy() {this.stopDeparture?.();}
  protected labels() { return tagLabels(this.locale(), this.commitOnBlur()); }
  @Input() set value(value: readonly string[]) { this.state.set(Array.isArray(value) ? value : []); }
  private onChange: (value: string[]) => void = () => {}; private onTouched: () => void = () => {};
  writeValue(value: unknown) { this.state.set(Array.isArray(value) ? value.filter(v => typeof v === 'string') : []); }
  registerOnChange(fn: (value: string[]) => void) { this.onChange = fn; }
  registerOnTouched(fn: () => void) { this.onTouched = fn; }
  setDisabledState(disabled: boolean) { this.formDisabled.set(disabled); }
  protected edit(event: Event) { this.draft.set((event.target as HTMLInputElement).value); this.issue.set(null); }
  private change(value: string[]) { this.state.set(value); this.valueChange.emit(value); this.onChange(value); }
  protected add(focus = true) {
    if (this.disabled() || this.formDisabled() || !this.draft().trim()) return;
    const result = addTags(this.state(), this.draft(), this.maxTags());
    if (result.tags.length !== this.state().length) this.change(result.tags);
    this.draft.set(result.remainder); this.issue.set(result.issue); if (focus) this.entry().nativeElement.focus();
  }
  protected remove(index: number, event?: MouseEvent) {
    if (this.disabled() || this.formDisabled()) return;
    if (event) focusAfterTagRemoval(event.currentTarget as HTMLButtonElement, index);
    this.change(this.state().filter((_, i) => i !== index)); this.issue.set(null); if (!event) this.entry().nativeElement.focus();
  }
  protected key(event: KeyboardEvent) {
    if (event.isComposing || event.keyCode === 229) return;
    if ((event.key === 'Enter' && this.draft().trim()) || [',', '،'].includes(event.key)) { event.preventDefault(); this.add(); }
    else if (event.key === 'Backspace' && !this.draft() && this.state().length) { event.preventDefault(); this.remove(this.state().length - 1); }
  }
  private leave() {
    if (this.commitOnBlur()) this.add(false);
    this.onTouched();
  }
}
