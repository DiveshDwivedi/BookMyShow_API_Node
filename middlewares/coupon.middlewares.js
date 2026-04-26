const mongoose = require("mongoose");
const { errorResponseBody } = require("../utils/responseBody");
const { STATUS } = require("../utils/constant");

const validateCouponCreateRequest = (req, res, next) => {
  const {
    couponCode,
    discountType,
    discountValue,
    minAmount,
    maxDiscount,
    usageLimit,
    expiryDate,
    isActive
  } = req.body;

  // 1️⃣ couponCode validation
  if (!couponCode || typeof couponCode !== "string" || couponCode.trim().length < 3) {
    errorResponseBody.err = 'couponCode is required and must be at least 3 characters';
    return res.status(STATUS.UNPROCESSABLE_ENTITY).json(errorResponseBody);
  }

  // 2️⃣ discountType validation
  const allowedTypes = ["percentage", "flat"];
  if (!discountType || !allowedTypes.includes(discountType)) {
    errorResponseBody.err = `discountType must be one of: ${allowedTypes.join(", ")}`;
    return res.status(STATUS.UNPROCESSABLE_ENTITY).json(errorResponseBody);
  }

  // 3️⃣ discountValue validation
  if (
    typeof discountValue !== "number" || discountValue <= 0) {
        errorResponseBody.err = 'discountValue must be a positive number';
        return res.status(STATUS.UNPROCESSABLE_ENTITY).json(errorResponseBody);
  }

  // 4️⃣ percentage-specific validation
  if (discountType === "percentage" && discountValue > 100) {
    errorResponseBody.err = 'percentage discount cannot exceed 100';
    return res.status(STATUS.UNPROCESSABLE_ENTITY).json(errorResponseBody);
  }

  // 5️⃣ minAmount validation (optional)
  if (minAmount !== undefined && typeof minAmount !== "number") {
    errorResponseBody.err = 'minAmount must be a number';
    return res.STATUS(STATUS.UNPROCESSABLE_ENTITY).json(errorResponseBody);
  }

  // 6️⃣ maxDiscount validation (optional)
  if (maxDiscount !== undefined && typeof maxDiscount !== "number") {
    errorResponseBody.err = 'maxDiscount must be a number';
    return res.status(STATUS.UNPROCESSABLE_ENTITY).json(errorResponseBody);
  }

  // 7️⃣ usageLimit validation
  if (usageLimit !== undefined &&(typeof usageLimit !== "number" || usageLimit <= 0)) {
    errorResponseBody.err = 'usageLimit must be a positive number';
    return res.status(STATUS.UNPROCESSABLE_ENTITY).json(errorResponseBody);
  }

  // 8️⃣ expiryDate validation
  if (!expiryDate || isNaN(Date.parse(expiryDate))) {
    errorResponseBody.err = 'valid expiryDate is required';
    return res.status(STATUS.UNPROCESSABLE_ENTITY).json(errorResponseBody);
  }

  // 9️⃣ isActive validation (optional)
  if (isActive !== undefined && typeof isActive !== "boolean") {
    errorResponseBody.err = 'isActive must be a boolean';
    return res.status(STATUS.UNPROCESSABLE_ENTITY).json(errorResponseBody);
  }

  next();
};

module.exports = {
  validateCouponCreateRequest
};