const mongoose = require('mongoose');
const reviewRepo = require('../repositories/review.repository');
const bookingRepo = require('../repositories/booking.repository');

const { STATUS } = require('../utils/constant');

const {
  getCache,
  setCache,
  deleteCache
} = require('../utils/redisCache');


// =======================
// ⭐ CREATE REVIEW
// =======================
const createReview = async (data) => {
  const { userId, movieId } = data;

  const existingReview = await reviewRepo.findByMovieAndUser(movieId, userId);

  if (existingReview) {
    throw {
      err: 'You already reviewed this movie',
      code: STATUS.UNPROCESSABLE_ENTITY
    };
  }

  
  const booking = await bookingRepo.findAll({
    userId,
    movieId,
    status: 'CONFIRMED'
  });
  console.log(booking)

  if (!booking) {
    throw {
      err: 'Invalid booking',
      code: STATUS.BAD_REQUEST
    };
  }

  const review = await reviewRepo.create(data);

  await deleteCache(`reviews:${movieId}`);

  return review;
};


// =======================
// ⭐ GET SINGLE REVIEW
// =======================
const getReview = async (userId, id) => {
  const cacheKey = `review_data_user_id:${userId}_review:${id}`;

  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const review = await reviewRepo.findById(id);
  if (review) {
    await setCache(cacheKey, review, 300);
  }
  return review;
};


// =======================
// ⭐ UPDATE REVIEW
// =======================
const updateReview = async (id, data) => {
  const review = await reviewRepo.updateById(id, data);

  if (review) {
    await deleteCache(`reviews:${review.movieId}`);
    await deleteCache(`review:${id}`);
  }

  return review;
};


// =======================
// ⭐ DELETE REVIEW
// =======================
const deleteReview = async (id) => {
  const review = await reviewRepo.deleteById(id);

  if (review) {
    await deleteCache(`reviews:${review.movieId}`);
    await deleteCache(`review:${id}`);
  }

  return review;
};


// =======================
// ⭐ GET REVIEWS BY MOVIE
// =======================
const getReviewsByMovie = async ({
  movieId,
  page = 1,
  limit = 10,
  sortBy = 'latest',
  rating,
  verified
}) => {
  page = Number(page);
  limit = Number(limit);

  const cacheKey =
    `reviews:${movieId}:${page}:${limit}:${sortBy}:${rating || 'all'}:${verified || 'all'}`;

  const cachedData = await getCache(cacheKey);
  if (cachedData) return cachedData;

  const query = {
  movieId: new mongoose.Types.ObjectId(movieId),
  status: 'ACTIVE'
};

  if (rating) query.rating = Number(rating);
  if (verified !== undefined) query.isVerified = verified === 'true';

  const sortOption =
    sortBy === 'latest'
      ? { createdAt: -1 }
      : sortBy === 'rating'
      ? { rating: -1 }
      : sortBy === 'likes'
      ? { likesCount: -1 }
      : { createdAt: -1 };

  const skip = (page - 1) * limit;

  // ✅ FIXED — array destructuring
  const [reviews, total] = await reviewRepo.findWithPagination({
    query,
    sortOption,
    skip,
    limit,
  });

  const result = {
    data: reviews,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };

  await setCache(cacheKey, result, 300);

  return result;
};


// =======================
// EXPORT
// =======================
module.exports = {
  createReview,
  getReview,
  updateReview,
  deleteReview,
  getReviewsByMovie
};