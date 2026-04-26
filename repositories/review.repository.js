const Review = require('../models/review.model');

// =======================
// DB OPERATIONS ONLY
// =======================

const create = (data) => {
  return Review.create(data);
};

const findByMovieAndUser = (movieId, userId) => {
  return Review.findOne({ movieId, userId });
};

const findById = (id) => {
  return Review.findById(id);
};

const updateById = (id, data) => {
  return Review.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });
};

const deleteById = (id) => {
  return Review.findByIdAndDelete(id);
};

const findWithPagination = ({ query, sortOption, skip, limit }) => {
  return Promise.all([
    Review.find(query).sort(sortOption).skip(skip).limit(limit),
    Review.countDocuments(query)
  ]);
};

module.exports = {
  create,
  findByMovieAndUser,
  findById,
  updateById,
  deleteById,
  findWithPagination
};