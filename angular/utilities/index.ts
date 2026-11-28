import { Directive, ElementRef, Pipe, forwardRef, inject, input } from '@angular/core';
import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';
import { maskDigits, formatBaftNumber, formatBaftTimestamp, type BaftInputMask } from '../../shared/utilities/format';
export * from '../../shared/utilities/format';
@Pipe({name:'baftNumber', standalone:true})
export class BaftNumberPipe { transform = formatBaftNumber; }
@Pipe({name:'baftTimestamp', standalone:true})
export class BaftTimestampPipe { transform = formatBaftTimestamp; }
@Directive({selector:'input[baftInputMask]', standalone:true,
  providers:[{provide:NG_VALUE_ACCESSOR,useExisting:forwardRef(() => BaftInputMaskDirective),multi:true}],
  host:{inputmode:'numeric','(input)':'edit()', '(blur)':'touched()'}})
export class BaftInputMaskDirective implements ControlValueAccessor {
  readonly baftInputMask = input.required<BaftInputMask>();
  private readonly el = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;
  private change: (value: string) => void = () => {};
  protected touched = () => {};
  edit() {
    const next = maskDigits(this.el.value,this.baftInputMask(),this.el.selectionStart ?? this.el.value.length);
    this.el.value = next.display;
    if (this.el.selectionStart !== null) this.el.setSelectionRange(next.caret,next.caret);
    this.change(next.raw);
  }
  writeValue(value: string | null) { this.el.value = maskDigits(String(value ?? ''), this.baftInputMask()).display; }
  registerOnChange(fn: (value:string)=>void) { this.change = fn; }
  registerOnTouched(fn: ()=>void) { this.touched = fn; }
  setDisabledState(disabled:boolean) { this.el.disabled = disabled; }
}
export * from './resize';
export * from './paginator';
