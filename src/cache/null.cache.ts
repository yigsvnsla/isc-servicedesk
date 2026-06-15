import { Cache } from "./cache.interface";

export class NullCache implements Cache {
  private store = new Map<string, string>();

  async get<T>(key: string): Promise<T | undefined> {
    const val = this.store.get(key);
    if (val === undefined) return undefined;
    try {
      return JSON.parse(val) as T;
    } catch {
      return val as unknown as T;
    }
  }

  async set<T>(key: string, value: T): Promise<void> {
    const serialized = typeof value === "string" ? value : JSON.stringify(value);
    this.store.set(key, serialized);
  }

  async del(key: string): Promise<void> {
    this.store.delete(key);
  }

  async has(key: string): Promise<boolean> {
    return this.store.has(key);
  }
}
