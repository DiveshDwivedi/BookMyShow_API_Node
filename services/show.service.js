const showRepo = require('../repositories/show.repository');
const theaterRepo = require('../repositories/theater.repository');
const mongoose = require('mongoose');

// helper for ID validation
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// =======================
// CREATE SHOW
// =======================
const createShow = async (data) => {
  if (!isValidId(data.theaterId)) {
    throw new Error('Invalid theater ID');
  }

  const theater = await theaterRepo.findById(data.theaterId);
  if (!theater) {
    throw new Error('Theater not found');
  }

  return await showRepo.create(data);
};


// =======================
// UPDATE SHOW
// =======================
const updateShowById = async (id, data) => {
  if (!isValidId(id)) {
    throw new Error('Invalid show ID');
  }

  const updated = await showRepo.updateById(id, data);

  if (!updated) {
    throw new Error('Show not found');
  }

  return updated;
};


// =======================
// DELETE SHOW
// =======================
const deleteShowById = async (id) => {
  if (!isValidId(id)) {
    throw new Error('Invalid show ID');
  }

  const deleted = await showRepo.deleteById(id);

  if (!deleted) {
    throw new Error('Show not found');
  }

  return deleted;
};


// =======================
// GET SHOW BY ID
// =======================
const getShowById = async (id) => {
  if (!isValidId(id)) {
    throw new Error('Invalid show ID');
  }

  const show = await showRepo.findById(id);
  console.log(show);
  if (!show) {
    throw new Error('Show not found');
  }

  return show;
};


// =======================
// GET ALL SHOWS
// =======================
const getShows = async (filter = {}) => {
  return await showRepo.find(filter);
};

module.exports = {
  createShow,
  updateShowById,
  deleteShowById,
  getShowById,
  getShows
};