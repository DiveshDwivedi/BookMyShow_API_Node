const movieRepo = require('../repositories/movie.repository');
const { STATUS } = require('../utils/constant');

const {
  getCache,
  setCache,
  deleteCache
} = require('../utils/redisCache');


// =======================
// ⭐ CREATE MOVIE
// =======================
const createMovie = async (data) => {
  const movie = await movieRepo.create(data);

  await deleteCache('movies:all');

  return movie;
};


// =======================
// ⭐ DELETE MOVIE
// =======================
const deleteMovie = async (id) => {
  const movie = await movieRepo.deleteById(id);

  if (!movie) {
    throw {
      err: "No movie record found for the id provided",
      code: STATUS.NOT_FOUND
    };
  }

  await deleteCache(`movie:${id}`);
  await deleteCache('movies:all');

  return movie;
};


// =======================
// ⭐ GET MOVIE BY ID (CACHE ENABLED)
// =======================
const getMovieById = async (id) => {
  const cacheKey = `movie:${id}`;

  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const movie = await movieRepo.findById(id);

  if (!movie) {
    throw {
      err: "No movie found for the corresponding id provided",
      code: STATUS.NOT_FOUND
    };
  }

  await setCache(cacheKey, movie, 300);

  return movie;
};


// =======================
// ⭐ UPDATE MOVIE
// =======================
const updateMovie = async (id, data) => {
  const movie = await movieRepo.updateById(id, data);

  if (!movie) {
    throw {
      err: "Movie not found",
      code: STATUS.NOT_FOUND
    };
  }

  await deleteCache(`movie:${id}`);
  await deleteCache('movies:all');

  return movie;
};


// =======================
// ⭐ FETCH MOVIES (FILTER + CACHE)
// =======================
const fetchMovies = async (filter = {}) => {
  const cacheKey = `movies:${JSON.stringify(filter)}`;

  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const query = {};

  if (filter.name) {
    query.name = filter.name;
  }

  const movies = await movieRepo.find(query);

  if (!movies.length) {
    throw {
      err: "No movies found",
      code: STATUS.NOT_FOUND
    };
  }

  await setCache(cacheKey, movies, 300);

  return movies;
};


// =======================
// EXPORT
// =======================
module.exports = {
  createMovie,
  deleteMovie,
  getMovieById,
  updateMovie,
  fetchMovies
};