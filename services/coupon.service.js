const couponRepo = require('../repositories/coupon.repository');
const mongoose = require('mongoose');
const { STATUS } = require('../utils/constant');

const {
  getCache,
  setCache,
  deleteCache
} = require('../utils/redisCache');


// =======================
// ⭐ CREATE COUPON
// =======================
const createCoupon = async (data) => {
  const coupon = await couponRepo.create(data);

  await deleteCache(`coupon:all`);

  return coupon;
};


// =======================
// ⭐ UPDATE COUPON
// =======================
const updateCoupon = async (couponId, data) => {
  const coupon = await couponRepo.updateById(couponId, data);

  if (!coupon) {
    throw { err: "Coupon not found", code: STATUS.NOT_FOUND };
  }

  await deleteCache(`coupon:${couponId}`);
  await deleteCache(`coupon:all`);

  return coupon;
};


// =======================
// ⭐ GET COUPON BY ID (WITH CACHE)
// =======================
const getCouponById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw { err: "Invalid Coupon ID", code: STATUS.BAD_REQUEST };
  }

  const cacheKey = `coupon:${id}`;

  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const coupon = await couponRepo.findById(id);

  if (!coupon) {
    throw { err: "Coupon not found", code: STATUS.NOT_FOUND };
  }

  await setCache(cacheKey, coupon, 300);

  return coupon;
};


// =======================
// ⭐ DELETE COUPON
// =======================
const deleteCoupon = async (id) => {
  const coupon = await couponRepo.deleteById(id);

  if (!coupon) {
    throw { err: "Coupon not found", code: STATUS.NOT_FOUND };
  }

  await deleteCache(`coupon:${id}`);
  await deleteCache(`coupon:all`);

  return coupon;
};


// =======================
// EXPORT
// =======================
module.exports = {
  createCoupon,
  updateCoupon,
  getCouponById,
  deleteCoupon
};