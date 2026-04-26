const theaterRepo = require('../repositories/theater.repository');
const { STATUS } = require('../utils/constant');
const formatValidationError = require('../utils/errors/formatValidationError');
const { getCache, setCache, deleteCache } = require('../utils/redisCache');

// =======================
// CREATE THEATER
// =======================
const createTheater = async (data) => {
  try {
    const theater = await theaterRepo.create(data);

    await deleteCache("theaters:all");

    return theater;
  } catch (error) {
    if (error.name === "ValidationError") throw formatValidationError(error);
    throw error;
  }
};

// =======================
// DELETE THEATER
// =======================
const deleteTheater = async (id) => {
  const theater = await theaterRepo.deleteById(id);

  if (!theater) {
    throw { err: "No record of theater found", code: STATUS.NOT_FOUND };
  }

  await deleteCache(`theater:${id}`);
  await deleteCache("theaters:all");

  return theater;
};

// =======================
// GET BY ID
// =======================
const getTheaterById = async (id) => {
  const cacheKey = `theater:${id}`;

  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const theater = await theaterRepo.findById(id);

  if (!theater) {
    throw { err: "No theater found", code: STATUS.NOT_FOUND };
  }

  await setCache(cacheKey, theater, 300);
  return theater;
};

// =======================
// GET ALL
// =======================

const getAllTheaters = async (data = {}) => {
  const cacheKey = `theaters:${JSON.stringify(data)}`;

  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const query = {};

  const page = Number(data.page || 1);
  const limit = Number(data.limit || 10);
  const skip = (page - 1) * limit;

  if (data.city) query.city = data.city;
  if (data.pincode) query.pincode = data.pincode;
  if (data.name) query.name = data.name;
  if (data.movieId) query.movies = data.movieId;

  const { data: theaters, total } = await theaterRepo.find(query, skip, limit);

  const result = {
    data: theaters,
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
// UPDATE THEATER
// =======================
const updateTheater = async (id, data) => {
  const theater = await theaterRepo.updateById(id, data, {
    new: true,
    runValidators: true,
  });

  if (!theater) {
    throw { err: "No theater found", code: STATUS.NOT_FOUND };
  }

  await deleteCache(`theater:${id}`);
  await deleteCache("theaters:all");

  return theater;
};

// =======================
// UPDATE MOVIES
// =======================
const updateMoviesInTheater = async (theaterId, movieIds, insert) => {
  const theater = insert
    ? await theaterRepo.addMovies(theaterId, movieIds)
    : await theaterRepo.removeMovies(theaterId, movieIds);

  if (!theater) {
    throw { err: "No theatre found", code: STATUS.NOT_FOUND };
  }

  await deleteCache(`theater:${theaterId}`);
  await deleteCache("theaters:all");

  return theater.populate("movies");
};

// =======================
// GET MOVIES
// =======================
const getMoviesInATheatre = async (id) => {
  const cacheKey = `theater:movies:${id}`;

  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const theater = await theaterRepo.findWithMovies(id);

  if (!theater) {
    throw { err: "No theatre found", code: STATUS.NOT_FOUND };
  }

  await setCache(cacheKey, theater, 300);
  return theater;
};

// =======================
// CHECK MOVIE
// =======================
const checkMovieInATheatre = async (theatreId, movieId) => {
  const theater = await theaterRepo.findById(theatreId);

  if (!theater) {
    throw { err: "No theatre found", code: STATUS.NOT_FOUND };
  }

  if (!theater.movies.includes(movieId)) {
    throw { err: "Movie not found in theatre", code: STATUS.NOT_FOUND };
  }

  return theater;
};



// =======================
module.exports = {
  createTheater,
  deleteTheater,
  getTheaterById,
  getAllTheaters,
  updateTheater,
  updateMoviesInTheater,
  getMoviesInATheatre,
  checkMovieInATheatre,
};