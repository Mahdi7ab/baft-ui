import {Component, computed, effect, forwardRef, input, linkedSignal, signal} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {BaftFieldAccessor} from './accessor';
import {BaftChipComponent} from './chip';
import {acceptFileDrag, filePickerIconPath, fileStatus, leavesFilePicker, selectFiles, type FileIssue} from '../../shared/fields/files';
import {fieldMessages, type BaftOptionFieldLocale} from '../../shared/fields/messages';

@Component({selector:'baft-file-preview', template:`@if (src()) { <img alt="" width="48" height="48" [src]="src()"> }`})
export class BaftFilePreviewComponent {
  readonly file = input.required<File>();
  readonly src = signal('');
  constructor() { effect(cleanup => {
    const url = URL.createObjectURL(this.file()); this.src.set(url);
    cleanup(() => URL.revokeObjectURL(url));
  }); }
}
@Component({selector:'baft-file-upload', standalone:true, imports:[BaftChipComponent, BaftFilePreviewComponent],
  providers:[{provide:NG_VALUE_ACCESSOR,useExisting:forwardRef(() => BaftFileUploadComponent),multi:true}],
  template:`<fieldset class="bf-option-field" [disabled]="inactive()"><legend>{{label()}}</legend>
    <label class="bf-file-picker" [attr.data-dragging]="dragging() || null"
      (dragenter)="drag($event)" (dragover)="drag($event)" (dragleave)="leaveDrag($event)" (drop)="drop($event)">
      <span class="bf-file-picker-icon"><svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path [attr.d]="icon" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
      </svg></span>
      <strong>{{pickerLabel()}}</strong><span class="bf-file-picker-hint">{{dropLabel()}}</span>
      <input type="file" #picker [attr.aria-label]="pickerLabel()" [multiple]="maxFiles() !== 1"
        [attr.accept]="accept() ?? allowedTypes()?.join(',')" (change)="add(picker)">
    </label>
    <span class="bf-file-status" role="status">{{error()}}</span>
    <ul class="bf-file-list">@for (f of value(); track f; let i = $index) { <li>
      @if (f.type.startsWith('image/')) { <baft-file-preview [file]="f"/> }
      <baft-chip [text]="f.name" [locale]="locale()" removable (remove)="removeAt(i, picker)"/>
    </li> }</ul></fieldset>`})
export class BaftFileUploadComponent extends BaftFieldAccessor<readonly File[]> {
  protected readonly empty = [];
  readonly label = input.required<string>();
  readonly locale = input<BaftOptionFieldLocale>('fa');
  readonly maxFiles = input(10);
  readonly maxBytes = input(12 * 1024 ** 2);
  readonly accept = input<string>();
  readonly allowedTypes = input<readonly string[]>();
  protected readonly pickerLabel = computed(() => fieldMessages[this.locale()].chooseFile(this.maxFiles() !== 1));
  protected readonly dropLabel = computed(() => fieldMessages[this.locale()].dropFile(this.maxFiles() !== 1));
  protected readonly icon = filePickerIconPath;
  protected readonly dragging = signal(false);
  private readonly issues = signal<FileIssue[]>([]);
  readonly error = linkedSignal(() => fileStatus(this.issues(), this.locale()));
  override writeValue(v: readonly File[] | null) { super.writeValue(v); this.issues.set([]); }
  add(input: HTMLInputElement) {
    const files = Array.from(input.files ?? []); input.value = ''; this.addFiles(files);
  }
  private addFiles(files: readonly File[]) {
    const result = selectFiles(this.value(), files, {maxFiles:this.maxFiles(), maxBytes:this.maxBytes(), allowedTypes:this.allowedTypes()});
    this.issues.set(result.issues);
    if (result.files.length !== this.value().length) this.commit(result.files);
  }
  protected drag(event: DragEvent) {
    if (acceptFileDrag(event, this.inactive()) && !this.inactive()) this.dragging.set(true);
  }
  protected leaveDrag(event: DragEvent) { if (leavesFilePicker(event)) this.dragging.set(false); }
  protected drop(event: DragEvent) {
    this.dragging.set(false);
    if (acceptFileDrag(event, this.inactive()) && !this.inactive()) this.addFiles(Array.from(event.dataTransfer?.files ?? []));
  }
  removeAt(i: number, picker: HTMLInputElement) {
    if (this.inactive()) return;
    picker.focus(); this.issues.set([]); this.commit(this.value().filter((_,j) => i !== j));
  }
}
