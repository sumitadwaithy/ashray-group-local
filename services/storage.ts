// src/services/storage.ts

export interface StorageDriver {
  get<T>(key: string): T | null;
  set<T>(key: string, value: T): void;
  remove(key: string): void;
}

// 🔹 CURRENT DRIVER = LocalStorage
class LocalStorageDriver implements StorageDriver {
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (err) {
      console.error("Storage GET error:", err);
      return null;
    }
  }

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error("Storage SET error:", err);
    }
  }

  remove(key: string): void {
    localStorage.removeItem(key);
  }
}

// 🔹 Export single storage instance
export const storage: StorageDriver = new LocalStorageDriver();