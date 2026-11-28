import type {BaftTextEditorAction, BaftTextEditorLabels} from '../../shared/editor/toolbar';
import {AfterViewInit, booleanAttribute, Component, ElementRef, EventEmitter, forwardRef, inject, Input, OnChanges, OnDestroy, Output, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {mountEditor} from '../../shared/editor';

@Component({selector:'bf-text-editor, baft-text-editor', standalone:true, template:'',
  providers:[{provide:NG_VALUE_ACCESSOR,useExisting:forwardRef(() => BaftTextEditorComponent),multi:true}]})
export class BaftTextEditorComponent implements ControlValueAccessor, AfterViewInit, OnChanges, OnDestroy {
  private host = inject(ElementRef<HTMLElement>);
  private platform = inject(PLATFORM_ID);
  private editor?: ReturnType<typeof mountEditor>;
  private html = '';
  private formDisabled = false;
  private change: (html: string) => void = () => {};
  private touch: () => void = () => {};
  @Input({transform:booleanAttribute}) allowRemoteImages = false;
  @Input() toolbar?: readonly BaftTextEditorAction[];
  @Input() labels?: Partial<BaftTextEditorLabels>;
  @Input() label = '';
  @Input() ariaLabel?: string;
  @Input() placeholder?: string;
  @Input() dir: 'ltr' | 'rtl' = 'rtl';
  @Input({transform:booleanAttribute}) readonly = false;
  @Input({transform:booleanAttribute}) required = false;
  @Input({transform:booleanAttribute}) disabled = false;
  @Input({transform:booleanAttribute}) showToolbar = true;
  @Input({transform:booleanAttribute}) showCharacterCount = true;
  @Input() set value(value: string | null) { this.writeValue(value); }
  @Output() valueChange = new EventEmitter<string>();

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platform)) return;
    this.editor = mountEditor(this.host.nativeElement, html => {
      this.html = html; this.change(html); this.valueChange.emit(html);
    }, () => this.touch());
    this.ngOnChanges(); this.editor.write(this.html);
  }
  ngOnChanges() { this.editor?.configure({...this, readOnly:this.readonly, disabled:this.disabled || this.formDisabled}); }
  ngOnDestroy() { this.editor?.destroy(); }
  writeValue(value: string | null) { this.html = value ?? ''; this.editor?.write(this.html); }
  registerOnChange(fn: (html: string) => void) { this.change = fn; }
  registerOnTouched(fn: () => void) { this.touch = fn; }
  setDisabledState(disabled: boolean) { this.formDisabled = disabled; this.ngOnChanges(); }
}

export type {BaftTextEditorAction, BaftTextEditorLabels} from '../../shared/editor/toolbar';
export {BAFT_TEXT_EDITOR_DEFAULT_TOOLBAR} from '../../shared/editor/toolbar';
