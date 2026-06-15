import Redis from "ioredis";
import { Result } from "../core/Result";
import { $redisClient } from "../clients/redis.client"
import { CacheRepository } from "../interfaces/cache-repository.interface"

export class RedisRepository implements CacheRepository {
  readonly _client: Redis;
  readonly _prefix: string;

  constructor(client: Redis, prefix: string = "redis:") {
    this._client = client;
    this._prefix = prefix;
  }

  public static build(){
    return new RedisRepository($redisClient)
  }

  public async get<T>(key: string): Promise<Result<T, null>> {
    try {
      const value = await this._client.get(`${this._prefix}${key}`);
      if (!value) return Result.failure(null);
      return Result.success(JSON.parse(value) as T);
    } catch {
      return Result.failure(null);
    }
  }

  public async set<T>(key: string, value: T, ttl?: number): Promise<Result<T, null>> {
    try {
      const serialized: string  = JSON.stringify(value);
      if (ttl) {
        const result = await this._client.setex(`${this._prefix}${key}`, ttl, serialized);
        if (result != "OK") return Result.failure(null);
        return Result.success(value)
      } else {
        const result = await this._client.set(`${this._prefix}${key}`, serialized);
        if (result != "OK") return Result.failure(null);
        return Result.success(value)
      }
    } catch {
      return Result.failure(null);
    }
  }

  public async del(key: string): Promise<Result<void, null>>{
    const val =  await this._client.del(`${this._prefix}${key}`);
    if (val === 1) return Result.success(undefined) 
    return Result.failure(null)
  }

  public async has(key: string): Promise<Result<boolean, false>>{
    const val = await this._client.exists(`${this._prefix}${key}`);
    if (val === 1) return Result.success(true) 
    return Result.failure(false)
  }
}