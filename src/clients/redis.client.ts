import Redis from "ioredis";

export const $redisClient = new Redis(`${Bun.env.APP_REDIS_URL}`, {
  maxRetriesPerRequest: 3,
  retryStrategy: (times) => {
    if (times > 3) return null;
    return Math.min(times * 200, 2000);
  },
  lazyConnect: true,
});
