import { Result } from "../core/Result";

export interface CacheRepository {
  get<T>(key: string): Promise<Result<T, null>>;
  set<T>(key: string, value: T, ttl?: number): Promise<Result<T, null>>;
  del(key: string): Promise<Result<void, null>>;
  has(key: string): Promise<Result<boolean, false>>;
}
