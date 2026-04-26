const reviewService = require('../services/review.service');
const { STATUS } = require('../utils/constant');


// =======================
// ⭐ CREATE REVIEW
// =======================
const createReview = async (req, res) => {
  try {
    const userId = req.user;
    const response = await reviewService.createReview({ ...req.body, userId });

    return res.status(STATUS.OK).json({
      success: true,
      message: 'Review created successfully.',
      data: response,
      err: {}
    });
  } catch (error) {
    console.log(error)
    return res.status(error.code || STATUS.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.err || 'Something went wrong, cannot process the request',
      data: {},
      err: error.err || {}
    });
  }
};


// =======================
// ⭐ GET SINGLE REVIEW
// =======================
const getReview = async (req, res) => {
  try {
    const response = await reviewService.getReview(req.user,req.params.id);
    return res.status(STATUS.OK).json({
      success: true,
      message: 'Review fetched successfully.',
      data: response,
      err: {}
    });
  } catch (error) {
    return res.status(error.code || STATUS.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.err || 'Something went wrong, cannot process the request',
      data: {},
      err: error.err || {}
    });
  }
};


// =======================
// ⭐ UPDATE REVIEW
// =======================
const updateReview = async (req, res) => {
  try {
    const response = await reviewService.updateReview(req.params.id, req.body);

    return res.status(STATUS.OK).json({
      success: true,
      message: 'Review updated successfully.',
      data: response,
      err: {}
    });
  } catch (error) {
    return res.status(error.code || STATUS.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.err || 'Something went wrong, cannot process the request',
      data: {},
      err: error.err || {}
    });
  }
};


// =======================
// ⭐ DELETE REVIEW
// =======================
const deleteReview = async (req, res) => {
  try {
    const response = await reviewService.deleteReview(req.params.id);

    return res.status(STATUS.OK).json({
      success: true,
      message: 'Review deleted successfully.',
      data: response,
      err: {}
    });
  } catch (error) {
    return res.status(error.code || STATUS.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.err || 'Something went wrong, cannot process the request',
      data: {},
      err: error.err || {}
    });
  }
};


// =======================
// ⭐ GET REVIEWS BY MOVIE
// =======================
const getMovieReviews = async (req, res) => {
  try {
    const { movieId } = req.params;
    const { page, limit, sortBy, rating, verified } = req.query;

    const result = await reviewService.getReviewsByMovie({
      movieId,
      page,
      limit,
      sortBy,
      rating,
      verified
    });

    return res.status(STATUS.OK).json({
      success: true,
      message: 'Reviews fetched successfully.',
      data: result.data,           // ✅ reviews array
      pagination: result.pagination, // ✅ pagination info
      err: {}
    });
  } catch (error) {
    return res.status(error.code || STATUS.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.err || 'Something went wrong, cannot process the request',
      data: {},
      err: error.err || {}
    });
  }
};


module.exports = {
  createReview,
  getReview,
  updateReview,
  deleteReview,
  getMovieReviews
};