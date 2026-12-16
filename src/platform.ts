const memoryFallback = new Map<string, unknown>();

function tryLocalGet<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return (memoryFallback.get(key) as T) ?? null;
  }
}

function tryLocalSet<T>(key: string, value: T): T {
  memoryFallback.set(key, value);
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Sandboxed iframe: memory fallback already updated
  }
  return value;
}

function tryLocalDelete(key: string): void {
  memoryFallback.delete(key);
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export const platform = {
  async load<T>(key: string, defaultValue: T): Promise<T> {
    const pf = window.pillowfort?.storage;
    if (pf) {
      try {
        const res = await Promise.race([
          pf.get<T>(key, defaultValue),
          new Promise<T>((resolve) => setTimeout(() => resolve(defaultValue), 800)),
        ]);
        return res ?? defaultValue;
      } catch {
        return defaultValue;
      }
    }
    const local = tryLocalGet<T>(key);
    return local ?? defaultValue;
  },

  async save<T>(key: string, value: T): Promise<void> {
    const pf = window.pillowfort?.storage;
    if (pf) {
      try {
        await pf.set(key, value);
        return;
      } catch {
        // fallback below
      }
    }
    tryLocalSet(key, value);
  },

  async clear(key: string): Promise<void> {
    const pf = window.pillowfort?.storage;
    if (pf) {
      try {
        await pf.delete(key);
        return;
      } catch {
        // fallback below
      }
    }
    tryLocalDelete(key);
  },

  registerAutoSave(getter: () => Record<string, unknown>): () => void {
    const pf = window.pillowfort?.storage;
    if (pf?.onAutoSave) {
      try {
        return pf.onAutoSave(() => getter(), { intervalMs: 12000 });
      } catch {
        return () => {};
      }
    }
    return () => {};
  },

  setTouchControls(active: boolean): void {
    const gp = window.pillowfort?.gamepad;
    if (!gp) return;
    if (!active) {
      gp.setControls(null);
      return;
    }
    gp.setControls({
      dpad: 'arrows',
      a: { label: 'Interact', key: 'KeyE' },
    });
  },
};
