const bookingRepo = require('../repositories/booking.repository');
const showRepo = require('../repositories/show.repository');
const couponRepo = require('../repositories/coupon.repository');

const { STATUS } = require('../utils/constant');

const {
  getCache,
  setCache,
  deleteCache
} = require('../utils/redisCache');


// =======================
// ⭐ CREATE BOOKING (BUSINESS LOGIC)
// =======================
const createBooking = async (data) => {
  
  const show = await showRepo.findOne({
    movieId: data.movieId,
    theaterId: data.theaterId
});

  if (!show) {
    throw { err: "No show found for the given id", code: STATUS.NOT_FOUND };
  }

  let coupon = null;

  if (data.couponId) {
    coupon = await couponRepo.findCouponById(data.couponId);

    if (!coupon) {
      throw { err: "Invalid coupon", code: STATUS.NOT_FOUND };
    }
  }

  // 💰 PRICE CALCULATION
  const totalAmount = data.noOfSeats * show.price;
  let discountAmount = 0;

  if (coupon) {
    if (coupon.discountType === "percentage") {
      discountAmount = (totalAmount * coupon.discountValue) / 100;

      if (coupon.maxDiscount) {
        discountAmount = Math.min(discountAmount, coupon.maxDiscount);
      }
    } else {
      discountAmount = coupon.discountValue;
    }
  }

  data.totalCost = Math.max(totalAmount - discountAmount, 0);

  const booking = await bookingRepo.create(data);

  // 🧹 CACHE INVALIDATION
  await deleteCache(`booking:user:${data.userId}`);
  await deleteCache(`booking:all`);

  return booking;
};


// =======================
// ⭐ GET USER BOOKINGS
// =======================
const getBooking = async (data) => {
  const cacheKey = `booking:user:${data.userId}`;

  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const bookings = await bookingRepo.findByUserId(data.userId);

  await setCache(cacheKey, bookings, 300);

  return bookings;
};


// =======================
// ⭐ GET ALL BOOKINGS
// =======================
const getAllBookings = async () => {
  const cacheKey = `booking:all`;

  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const bookings = await bookingRepo.findAll();

  await setCache(cacheKey, bookings, 300);

  return bookings;
};


// =======================
// ⭐ UPDATE BOOKING
// =======================
const updateBooking = async (data, bookingId) => {
  const booking = await bookingRepo.updateById(bookingId, data);

  if (!booking) {
    throw { err: "No booking found for the given id", code: STATUS.NOT_FOUND };
  }

  // 🧹 CACHE INVALIDATION
  await deleteCache(`booking:user:${booking.userId}`);
  await deleteCache(`booking:${bookingId}`);
  await deleteCache(`booking:all`);

  return booking;
};


// =======================
// ⭐ GET BOOKING BY ID (ACCESS CONTROL INCLUDED)
// =======================
const getBookingById = async (id, userId) => {
  const cacheKey = `booking:${id}`;

  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const booking = await bookingRepo.findById(id);

  if (!booking) {
    throw { err: 'No booking record found for the id', code: STATUS.NOT_FOUND };
  }

  // 🔐 AUTHORIZATION CHECK
  if (booking.userId.toString() !== userId.toString()) {
    throw { err: 'Not able to access the booking', code: STATUS.UNAUTHORISED };
  }

  await setCache(cacheKey, booking, 300);

  return booking;
};


// =======================
// EXPORT
// =======================
module.exports = {
  createBooking,
  getBooking,
  updateBooking,
  getAllBookings,
  getBookingById
};