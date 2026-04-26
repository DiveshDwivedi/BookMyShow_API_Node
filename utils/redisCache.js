const redisClient = require('../config/redis').redisClient;

// 🔥 Get from cache
const getCache = async (key) => {
  const data = await redisClient.get(key);
  return data ? JSON.parse(data) : null;
};

// 🔥 Set cache
const setCache = async (key, value, ttl = 300) => {
  return redisClient.set(key, JSON.stringify(value), {
    EX: ttl
  });
};

// 🔥 Delete cache
const deleteCache = async (key) => {
  return redisClient.del(key);
};

module.exports = {
  getCache,
  setCache,
  deleteCache
};

// ttl - Time to leave