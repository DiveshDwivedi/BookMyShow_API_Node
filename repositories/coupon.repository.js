const Coupon = require("../models/coupon.model");

// =======================
// CREATE
// =======================
const createCoupon = (data) => {
  return Coupon.create(data);
};


// =======================
// UPDATE
// =======================
const updateCouponById = (couponId, data) => {
  return Coupon.findByIdAndUpdate(
    couponId,
    data,
    { new: true, runValidators: true }
  );
};


// =======================
// GET BY ID
// =======================
const findCouponById = (id) => {
  return Coupon.findById(id);
};


// =======================
// DELETE
// =======================
const deleteCouponById = (id) => {
  return Coupon.findByIdAndDelete(id);
};

module.exports = {
  createCoupon,
  updateCouponById,
  findCouponById,
  deleteCouponById
};