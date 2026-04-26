const screenRepo = require('../repositories/screen.repository');
const { STATUS } = require('../utils/constant');

const {
  getCache,
  setCache,
  deleteCache
} = require('../utils/redisCache');


// =======================
// ⭐ CREATE SCREEN
// =======================
const createScreen = async (data) => {
  const screen = await screenRepo.create(data);

  await deleteCache("screen:all");

  return screen;
};


// =======================
// ⭐ UPDATE SCREEN
// =======================
const updateScreen = async (id, data) => {
  const screen = await screenRepo.updateById(id, data);

  if (!screen) {
    throw {
      err: "Screen not found",
      code: STATUS.NOT_FOUND
    };
  }

  await deleteCache(`screen:${id}`);
  await deleteCache("screen:all");

  return screen;
};


// =======================
// ⭐ GET SCREEN BY ID (CACHE ENABLED)
// =======================
const getScreenById = async (id) => {
  const cacheKey = `screen:${id}`;

  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const screen = await screenRepo.findById(id);

  if (!screen) {
    throw {
      err: "Screen not found",
      code: STATUS.NOT_FOUND
    };
  }

  await setCache(cacheKey, screen, 300);

  return screen;
};


// =======================
// EXPORT
// =======================
module.exports = {
  createScreen,
  updateScreen,
  getScreenById
};