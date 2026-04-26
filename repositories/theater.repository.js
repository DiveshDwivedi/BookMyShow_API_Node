const Theater = require("../models/theater.model");

// =======================
// CREATE THEATER
// =======================
const create = (data) => {
  return Theater.create(data);
};

// =======================
// DELETE THEATER
// =======================
const deleteById = (id) => {
  return Theater.findByIdAndDelete(id);
};

// =======================
// GET THEATER BY ID
// =======================
const findById = (id) => {
  return Theater.findById(id);
};

// =======================
// GET THEATERS (FILTERED + PAGINATION)
// =======================
const find = async (query, skip = 0, limit = 10) => {
  const data = await Theater.find(query)
    .skip(skip)
    .limit(limit);

  const total = await Theater.countDocuments(query);

  return { data, total };
};

// =======================
// UPDATE THEATER
// =======================
const updateById = (id, data, options = {}) => {
  return Theater.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
    ...options,
  });
};

// =======================
// ADD MOVIES
// =======================
const addMovies = (theaterId, movieIds) => {
  return Theater.findByIdAndUpdate(
    theaterId,
    { $addToSet: { movies: { $each: movieIds } } },
    { new: true }
  );
};

// =======================
// REMOVE MOVIES
// =======================
const removeMovies = (theaterId, movieIds) => {
  return Theater.findByIdAndUpdate(
    theaterId,
    { $pull: { movies: { $in: movieIds } } },
    { new: true }
  );
};

// =======================
// POPULATE MOVIES
// =======================
const findWithMovies = (id) => {
  return Theater.findById(id, {
    name: 1,
    movies: 1,
    address: 1,
  }).populate("movies");
};

// =======================
// EXPORTS
// =======================
module.exports = {
  create,
  deleteById,
  findById,
  find,   // ✅ FIXED (was findPagination ❌)
  updateById,
  addMovies,
  removeMovies,
  findWithMovies,
};