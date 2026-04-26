const mongoose = require("mongoose");
const { errorResponseBody } = require("../utils/responseBody");
const { STATUS } = require("../utils/constant");

const validateScreenCreateRequest = (req, res, next) => {
  const { theaterId, name, type, totalSeats } = req.body;

  // 1️⃣ theaterId validation
  if (!theaterId || !mongoose.Types.ObjectId.isValid(theaterId)) {
    errorResponseBody.err = 'Valid theaterId is required';
    return res.status(STATUS.UNPROCESSABLE_ENTITY).json(errorResponseBody);
  }

  // 2️⃣ name validation
  if (!name || typeof name !== "string" || name.trim().length === 0) {
    errorResponseBody.err = "Screen name is required";
    return res.status(STATUS.UNPROCESSABLE_ENTITY).json(errorResponseBody);
  }

  // 3️⃣ type validation
  const allowedTypes = ["2D", "3D", "IMAX"];
  
  if (type && !allowedTypes.includes(type)) {
    errorResponseBody.err = `Screen type must be one of: ${allowedTypes.join(", ")}`
    return res.status(STATUS.UNPROCESSABLE_ENTITY).json(errorResponseBody);
  }

  // 4️⃣ totalSeats validation
  if ( totalSeats === undefined || typeof totalSeats !== "number" || totalSeats <= 0) {
    errorResponseBody.err = 'totalSeats must be a positive number';
    return res.status(STATUS.UNPROCESSABLE_ENTITY).json(errorResponseBody);
  }

  next();
};

module.exports = {
  validateScreenCreateRequest
};