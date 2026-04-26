const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema({
  couponCode: {
    type: String,
    required: true,
    unique: true
  },

  discountType: {
    type: String,
    enum: ["percentage", "flat"],
    required: true
  },

  discountValue: {
    type: Number,
    required: true
  },

  minAmount: {
    type: Number,
    default: 0
  },

  maxDiscount: Number,

  usageLimit: {
    type: Number,
    default: 100
  },

  usedCount: {
    type: Number,
    default: 0
  },

  expiryDate: {
    type: Date,
    required: true
  },

  isActive: {
    type: Boolean,
    default: true
  }
});

const Coupon = new mongoose.model('Coupon', couponSchema)

module.exports = Coupon;
