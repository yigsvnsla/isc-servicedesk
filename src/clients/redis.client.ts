import Redis from "ioredis";

export const $redisClient = new Redis(`${Bun.env.APP_REDIS_URL}`, {
  maxRetriesPerRequest: 3,
  retryStrategy: (times) => {
    if (times > 3) return null;
    return Math.min(times * 200, 2000);
  },
  lazyConnect: true,
});

$redisClient.on("connect", () => console.log("✅ Redis connected"));
$redisClient.on("error", (err) => console.error("❌ Redis error:", err));
$redisClient.on("reconnecting", () => console.warn("🔄 Redis reconnecting..."));

// ✅ Cierra limpiamente solo al apagar el proceso
process.on("SIGINT", async () => {
  await $redisClient.quit();
  process.exit(0);
});