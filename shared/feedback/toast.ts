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

interface ToastTimer {
  remaining: number;
  deadline: number;
  handle?: ReturnType<typeof setTimeout>;
  reasons: Set<string | symbol>;
}

/** Own one queue per application (or SSR request), not a process-wide singleton. */
export class ToastQueue {
  private messages: readonly ToastMessage[] = [];
  private listeners = new Set<() => void>();
  private removalListeners = new Map<number, Set<() => void>>();
  private timers = new Map<number, ToastTimer>();
  private nextId = 1;
  readonly snapshot = () => this.messages;
  readonly subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };
  /** @internal Runs after removal and before subscribers render the updated queue. */
  onRemove(id: number, listener: () => void) {
    const listeners = this.removalListeners.get(id) ?? new Set<() => void>();
    listeners.add(listener);
    this.removalListeners.set(id, listeners);
    return () => {
      listeners.delete(listener);
      if (!listeners.size) this.removalListeners.delete(id);
    };
  }
  notify(message: string, options: ToastOptions = {}): number {
    const id = this.nextId++;
    const duration = options.duration ?? (options.action ? 0 : 5000);
    if (duration > 0) {
      const timer: ToastTimer = { remaining: duration, deadline: 0, reasons: new Set() };
      this.timers.set(id, timer);
      this.schedule(id, timer);
    }
    this.publish([...this.messages, { ...options, variant: options.variant ?? 'info', id, message }]);
    return id;
  }
  private schedule(id: number, timer: ToastTimer): void {
    timer.deadline = Date.now() + timer.remaining;
    timer.handle = setTimeout(() => this.dismiss(id), timer.remaining);
  }
  pause(id: number, reason: string | symbol): void {
    const timer = this.timers.get(id);
    if (!timer) return;
    if (!timer.reasons.size) {
      clearTimeout(timer.handle);
      timer.handle = undefined;
      timer.remaining = Math.max(0, timer.deadline - Date.now());
    }
    timer.reasons.add(reason);
  }
  resume(id: number, reason: string | symbol): void {
    const timer = this.timers.get(id);
    if (timer?.reasons.delete(reason) && !timer.reasons.size) this.schedule(id, timer);
  }
  dismiss(id: number): void {
    if (!this.messages.some(item => item.id === id)) return;
    clearTimeout(this.timers.get(id)?.handle);
    this.timers.delete(id);
    this.publish(this.messages.filter(item => item.id !== id));
  }
  activate(id: number): void {
    const action = this.messages.find(item => item.id === id)?.action;
    if (action) { this.dismiss(id); action.run(); }
  }
  clear(): void {
    for (const timer of this.timers.values()) clearTimeout(timer.handle);
    this.timers.clear();
    if (this.messages.length) this.publish([]);
  }
  private publish(messages: readonly ToastMessage[]): void {
    const previous = this.messages;
    this.messages = messages;
    if (messages.length < previous.length) {
      const remaining = new Set(messages.map(item => item.id));
      for (const item of previous) if (!remaining.has(item.id)) {
        const listeners = this.removalListeners.get(item.id);
        this.removalListeners.delete(item.id);
        for (const listener of listeners ?? []) listener();
      }
    }
    for (const listener of this.listeners) listener();
  }
}
