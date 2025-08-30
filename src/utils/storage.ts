    export function load<T>(key: string, fallback: T): T {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) as T : fallback;
      } catch {
        return fallback;
      }
    }

    export function save<T>(key: string, value: T) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch { /* ignore */ }
    }

    export function id(prefix = "id"): string {
      return `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
    }