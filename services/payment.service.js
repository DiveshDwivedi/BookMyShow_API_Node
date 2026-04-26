const paymentRepo = require('../repositories/payment.repository');
const bookingRepo = require('../repositories/booking.repository');

const Show = require('../models/show.model');
const User = require('../models/user.model');

const mongoose = require('mongoose');

const {
  BOOKING_STATUS,
  STATUS,
  PAYMENT_STATUS
} = require('../utils/constant');

const {
  getCache,
  setCache,
  deleteCache
} = require('../utils/redisCache');
const Booking = require('../models/booking.model');

const normalizeBookingStatus = (status) => {
  if (!status) return "pending";

  switch (status) {
    case "IN_PROCESS":
    case "PROCESSING":
    case "processing":
      return "processing";

    case "SUCCESSFULL":
    case "SUCCESS":
    case "success":
      return "success";

    case "CANCELLED":
    case "cancelled":
      return "cancelled";

    case "EXPIRED":
    case "expired":
      return "expired";

    default:
      return status.toLowerCase();
  }
};


// =======================
// ⭐ CREATE PAYMENT (BUSINESS FLOW)
// =======================
const createPayment = async (data) => {
  if (!data.bookingId || !mongoose.Types.ObjectId.isValid(data.bookingId)) {
    throw { err: "Invalid bookingId", code: STATUS.UNPROCESSABLE_ENTITY };
  }
  
  // 1️⃣ FETCH BOOKING
  const booking = await Booking.findById(data.bookingId);
  if (!booking) {
    throw { err: "Booking not found", code: 404 };
  }

  // 2️⃣ NORMALIZE STATUS (INSIDE FUNCTION FIX)
  const normalizeStatus = (status) => {
    if (!status) return "pending";

    switch (status) {
      case "IN_PROCESS":
      case "PROCESSING":
      case "processing":
        return "processing";

      case "SUCCESSFULL":
      case "SUCCESS":
      case "success":
        return "success";

      case "CANCELLED":
      case "cancelled":
        return "cancelled";

      case "EXPIRED":
      case "expired":
        return "expired";

      default:
        return status.toLowerCase();
    }
  };

  const status = normalizeStatus(booking.status);

  // 3️⃣ EXPIRY CHECK (do before locking)
  const minutes = Math.floor(
    (Date.now() - new Date(booking.createdAt)) / 60000
  );


  if (minutes > 5 && status === "pending") {
    booking.status = "expired";
    await booking.save();

    return await Booking.findById(booking._id);
  }

  // 4️⃣ VALIDATION (only allow safe states)
  const ALLOWED_STATUSES = ["pending", "processing"];

  if (!ALLOWED_STATUSES.includes(status)) {
    throw {
      err: `Booking is not in valid state. Current status: ${booking.status}`,
      code: 409
    };
  }

  // 5️⃣ LOCK BOOKING
  booking.status = "processing";
  await booking.save();

  // 🎬 SHOW FETCH
  const show = await Show.findOne({
    movieId: booking.movieId,
    theaterId: booking.theaterId,
    showId: data.showId
  });

 if (!show || show.status === "cancelled") {
  throw { err: "Show not available", code: 404 };
}

  // 💳 PAYMENT CREATE
  const payment = await paymentRepo.createPayment({
    bookingId: data.bookingId,
    amount: data.amount
  });

  // ❌ FAILURE FLOW
if (Number(payment.amount) !== Number(booking.totalCost)) {
  payment.status = PAYMENT_STATUS.FAILED;

  booking.status = "failed"; // ✅ FIXED

  await payment.save();
  await booking.save();

  return await bookingRepo.findById(booking._id);
}

  // ✅ SUCCESS FLOW
  payment.status = PAYMENT_STATUS.SUCCESS;

  show.noOfSeats -= booking.noOfSeats;

  // 🎟 SEAT UPDATE
  if (show.seatConfiguration) {
    const showSeatConfig = JSON.parse(
      show.seatConfiguration.replaceAll("'", '"')
    );

    const bookedSeats = JSON.parse(
      booking.seat.replaceAll("'", '"')
    );

    const bookedSeatsMap = {};

    bookedSeats.forEach((s) => {
      if (!bookedSeatsMap[s.rowNumber]) {
        bookedSeatsMap[s.rowNumber] = new Set();
      }
      bookedSeatsMap[s.rowNumber].add(s.seatNumber);
    });

    showSeatConfig.rows.forEach((row) => {
      if (bookedSeatsMap[row.number]) {
        row.seats = row.seats.map((seat) => {
          if (bookedSeatsMap[row.number].has(seat.number)) {
            seat.status = 2;
          }
          return seat;
        });
      }
    });

    show.seatConfiguration = JSON.stringify(showSeatConfig).replaceAll('"', "'");
  }

  await show.save();

  // ✅ FINAL UPDATE
  booking.status = "success";
  await booking.save();

  await payment.save();

  // 🧹 CACHE CLEANUP
  await deleteCache(`payment:${payment._id}`);
  await deleteCache(`payments:user:${booking.userId}`);
  await deleteCache(`payments:all`);

  return booking;
};


// =======================
// ⭐ GET PAYMENT BY ID (CACHE)
// =======================
const getPaymentById = async (id) => {
  const cacheKey = `payment:${id}`;

  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const payment = await paymentRepo.findPaymentById(id);

  if (!payment) {
    throw { err: 'No payment record found', code: STATUS.NOT_FOUND };
  }

  await setCache(cacheKey, payment, 300);

  return payment;
};


// =======================
// ⭐ GET ALL PAYMENTS (USER-BASED LOGIC)
// =======================
const getAllPayments = async (userId) => {
  const cacheKey = `payments:user:${userId}`;

  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const user = await User.findById(userId);

  let filter = {};

  if (user.userRole !== 'admin') {
    filter.userId = user.id;
  }

  const bookings = await bookingRepo.findAll(filter);

  const bookingIds = bookings.map(b => b._id);

  const payments = await paymentRepo.findBookingById(bookingIds);

  await setCache(cacheKey, payments, 300);

  return payments;
};


// =======================
// EXPORT
// =======================
module.exports = {
  createPayment,
  getPaymentById,
  getAllPayments
};