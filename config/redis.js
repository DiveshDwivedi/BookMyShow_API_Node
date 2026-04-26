const { createClient } = require("redis");

const redisClient = createClient({
   URL : process.env.REDIS_URL
});

redisClient.on("error", (err) => {
  console.error("Redis Error:", err);
});

const connectRedis = async () => {
  await redisClient.connect();
  console.log("✅ Redis Connected");
};

module.exports = {
  redisClient,
  connectRedis
};