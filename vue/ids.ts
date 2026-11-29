import {getCurrentInstance, inject, ssrContextKey, type InjectionKey} from 'vue';

/** Give each independent SSR app on the same page a distinct, stable prefix. */
export const baftIdPrefix: InjectionKey<string> = Symbol('Baft ID prefix');

const serverSequences = new WeakMap<object, number>();
let clientSequence = 0;
const attribute = 'data-baft-id';

/**
 * Vue <3.5 has no useId(). SSR numbers are request-local; carry the id in the
 * component's first element so hydration can reuse it even out of render order.
 * Call once in setup and bind `anchor` to the first element of the render result.
 */
export function useBaftId() {
  const instance = getCurrentInstance()!;
  const config = instance.appContext.config as {idPrefix?: string};
  const prefix = inject(baftIdPrefix, config.idPrefix ?? '').replace(/[^a-z0-9-]/gi,
    char => `_${char.charCodeAt(0).toString(16)}_`);
  const context = inject(ssrContextKey, null);
  const node = instance.vnode.el;
  // A fragment (Tabs) starts with Vue's opening comment, not its first element.
  const element = node?.nodeType === 8 && node.nodeValue === '[' ? node.nextSibling : node;
  const hydrated = element?.nodeType === 1 ? (element as Element).getAttribute(attribute) : null;
  let id: string;
  if (hydrated) id = hydrated;
  else if (context) {
    const sequence = serverSequences.get(context) ?? 0;
    serverSequences.set(context, sequence + 1);
    id = `bf-s-${prefix}-${sequence}`;
  } else id = `bf-c-${prefix}-${clientSequence++}`;
  return {id, anchor: {[attribute]: id}};
}
