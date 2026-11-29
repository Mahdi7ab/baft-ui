// Type public slots without depending on Vue 3.3's SlotsType. The component
// options and runtime instance are unchanged; only template type inference uses this.
export function withBaftSlots<S>() {
  return <C extends abstract new (...args: never[]) => {$slots: unknown}>(component: C) =>
    // A mapped type preserves the static fields but drops the original constructor.
    component as unknown as Omit<C, never> & {new(): Omit<InstanceType<C>, '$slots'> & {$slots: S}};
}
