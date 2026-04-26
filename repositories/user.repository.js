const User = require("../models/user.model");

// =======================
// ⭐ CREATE USER
// =======================
const create = async (data) => {
  return await User.create(data);
};

// =======================
// ⭐ FIND BY EMAIL
// =======================
const findByEmail = async (email) => {
  return await User.findOne({ email });
};

// =======================
// ⭐ FIND BY ID
// =======================
const findById = async (id) => {
  return await User.findById(id);
};

// =======================
// ⭐ UPDATE BY ID
// =======================
const updateById = async (id, updateData) => {
  return await User.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });
};

// =======================
// EXPORT
// =======================
module.exports = {
  create,
  findByEmail,
  findById,
  updateById,
};