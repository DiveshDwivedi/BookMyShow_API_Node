const Payment = require('../models/payment.model');
const Booking = require('../models/booking.model');
const Show = require('../models/show.model');
const User = require('../models/user.model');


// =======================
// PAYMENT DB OPS
// =======================
const createPayment = (data) => {
  return Payment.create(data);
};

const findPaymentById = (id) => {
  return Payment.findById(id);
};

const findPaymentsByBookingIds = (bookingIds) => {
  return Payment.find({
    bookingId: { $in: bookingIds }
  });
};


// =======================
// BOOKING OPS
// =======================
const findBookingById = (id) => {
  return Booking.findById(id);
};


// =======================
// SHOW OPS
// =======================
const findShow = (movieId, theaterId, showId) => {
  return Show.findOne({
    movieId,
    theaterId,
    showId
  });
};


// =======================
// USER OPS
// =======================
const findUserById = (id) => {
  return User.findById(id);
};


// =======================
// SAVE OPS (state updates)
// =======================
const saveBooking = (booking) => booking.save();
const saveShow = (show) => show.save();

module.exports = {
  createPayment,
  findPaymentById,
  findPaymentsByBookingIds,
  findBookingById,
  findShow,
  findUserById,
  saveBooking,
  saveShow
};