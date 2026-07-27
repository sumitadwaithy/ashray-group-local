type EventHandler = (data: unknown) => void;

export const INVENTORY_EVENTS = {
  BUILT: 'inventory:built',
  VALIDATED: 'inventory:validated',
  CLEARED: 'inventory:cleared',
} as const;

export class BaseInventory {
  private listeners = new Map<string, Set<EventHandler>>();

  on(event: string, handler: EventHandler): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(handler);
  }

  off(event: string, handler: EventHandler): void {
    this.listeners.get(event)?.delete(handler);
  }

  protected emit(event: string, data: unknown): void {
    this.listeners.get(event)?.forEach(handler => {
      try { handler(data); } catch { /* handler error */ }
    });
  }

  removeAllListeners(): void {
    this.listeners.clear();
  }
}
