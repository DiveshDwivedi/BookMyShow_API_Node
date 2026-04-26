const Screen = require("../models/screen.model");


// =======================
// CREATE SCREEN
// =======================
const createScreen = (data) => {
  return Screen.create(data);
};


// =======================
// UPDATE SCREEN
// =======================
const updateScreenById = (id, data) => {
  return Screen.findByIdAndUpdate(
    id,
    data,
    {
      new: true,
      runValidators: true
    }
  );
};


// =======================
// GET SCREEN BY ID
// =======================
const findScreenById = (id) => {
  return Screen.findById(id);
};


// =======================
// (OPTIONAL FUTURE EXTENSION)
// =======================
const findAllScreens = () => {
  return Screen.find();
};

module.exports = {
  createScreen,
  updateScreenById,
  findScreenById,
  findAllScreens
};