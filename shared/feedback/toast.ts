export type ToastVariant = 'info' | 'success' | 'warning' | 'error';
export interface ToastOptions {
  variant?: ToastVariant;
  title?: string;
  /** Zero or negative keeps the message until dismissed. Actions default to persistent. */
  duration?: number;
  action?: { label: string; run: () => void };
}
export interface ToastMessage extends Readonly<ToastOptions> {
  readonly id: number;
  readonly message: string;
  readonly variant: ToastVariant;
}

/** Own one queue per application (or SSR request), not a process-wide singleton. */
export class ToastQueue {
  private messages: readonly ToastMessage[] = [];
  private listeners = new Set<() => void>();
  private timers = new Map<number, ReturnType<typeof setTimeout>>();
  private nextId = 1;
  readonly snapshot = () => this.messages;
  readonly subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };
  notify(message: string, options: ToastOptions = {}): number {
    const id = this.nextId++;
    const duration = options.duration ?? (options.action ? 0 : 5000);
    if (duration > 0) this.timers.set(id, setTimeout(() => this.dismiss(id), duration));
    this.publish([...this.messages, { ...options, variant: options.variant ?? 'info', id, message }]);
    return id;
  }
  dismiss(id: number): void {
    if (!this.messages.some(item => item.id === id)) return;
    clearTimeout(this.timers.get(id));
    this.timers.delete(id);
    this.publish(this.messages.filter(item => item.id !== id));
  }
  activate(id: number): void {
    const action = this.messages.find(item => item.id === id)?.action;
    if (action) { this.dismiss(id); action.run(); }
  }
  clear(): void {
    for (const timer of this.timers.values()) clearTimeout(timer);
    this.timers.clear();
    if (this.messages.length) this.publish([]);
  }
  private publish(messages: readonly ToastMessage[]): void {
    this.messages = messages;
    for (const listener of this.listeners) listener();
  }
}
