import { booleanAttribute, computed, Directive, input, output, signal } from '@angular/core';
import type { ControlValueAccessor } from '@angular/forms';

@Directive({host: {'(focusout)': 'leave($event)'}})
export abstract class BaftFieldAccessor<T> implements ControlValueAccessor {
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly valueChange = output<T>();
  private readonly formDisabled = signal(false);
  readonly inactive = computed(() => this.disabled() || this.formDisabled());
  private readonly current = signal<T | undefined>(undefined);
  protected abstract readonly empty: T;
  readonly value = computed(() => this.current() ?? this.empty);
  private change: (v: T) => void = () => {};
  private touch = () => {};
  writeValue(v: T | null): void { this.current.set(v ?? this.empty); }
  registerOnChange(fn: (v: T) => void) { this.change = fn; }
  registerOnTouched(fn: () => void) { this.touch = fn; }
  setDisabledState(v: boolean) { this.formDisabled.set(v); }
  leave(event: FocusEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) this.touch();
  }
  protected commit(v: T) {
    if (this.inactive()) return;
    this.current.set(v); this.change(v); this.valueChange.emit(v);
  }
}
