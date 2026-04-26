const Movie = require('../models/movie.model');

// =======================
// CREATE MOVIE
// =======================
const create = (data) => {
  return Movie.create(data);
};

// =======================
// DELETE MOVIE
// =======================
const deleteById = (id) => {
  return Movie.findByIdAndDelete(id);
};

// =======================
// GET MOVIE BY ID
// =======================
const findById = (id) => {
  return Movie.findById(id);
};

// =======================
// UPDATE MOVIE
// =======================
const updateById = (id, data) => {
  return Movie.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });
};

// =======================
// FETCH MOVIES
// =======================
const find = (query) => {
  return Movie.find(query);
};

module.exports = {
  create,
  deleteById,
  findById,
  updateById,
  find
};