const Booking = require('../models/booking.model');

// Create booking
const create = (data) => {
  return Booking.create(data);
};

// Get bookings by user
const findByUserId = (userId) => {
  return Booking.find({ userId });
};

// Get all bookings
const findAll = () => {
  return Booking.find();
};

// Get booking by ID
const findById = (id) => {
  return Booking.findById(id);
};

// Update booking
const updateById = (id, data) => {
  return Booking.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

module.exports = {
  create,
  findByUserId,
  findAll,
  findById,
  updateById,
};