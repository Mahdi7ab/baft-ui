import {Component, computed, effect, forwardRef, input, linkedSignal, signal} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {BaftFieldAccessor} from './accessor';
import {BaftChipComponent} from './chip';
import {fileStatus, selectFiles, type FileIssue} from '../../shared/fields/files';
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
    <label>{{pickerLabel()}} <input type="file" #picker [multiple]="maxFiles() !== 1" [attr.accept]="accept() ?? allowedTypes()?.join(',')" (change)="add(picker)"></label>
    <span role="status">{{error()}}</span>
    <ul class="bf-file-list">@for (f of value(); track f; let i = $index) { <li>
      @if (f.type.startsWith('image/')) { <baft-file-preview [file]="f"/> }
      <baft-chip [text]="f.name" [locale]="locale()" removable (remove)="removeAt(i)"/>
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
  private readonly issues = signal<FileIssue[]>([]);
  readonly error = linkedSignal(() => fileStatus(this.issues(), this.locale()));
  override writeValue(v: readonly File[] | null) { super.writeValue(v); this.issues.set([]); }
  add(input: HTMLInputElement) {
    const result = selectFiles(this.value(), Array.from(input.files ?? []), {maxFiles:this.maxFiles(), maxBytes:this.maxBytes(), allowedTypes:this.allowedTypes()});
    input.value = ''; this.issues.set(result.issues);
    if (result.files.length !== this.value().length) this.commit(result.files);
  }
  removeAt(i: number) { this.issues.set([]); this.commit(this.value().filter((_,j) => i !== j)); }
}
