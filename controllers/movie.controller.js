const movieService = require('../services/movie.service');
const { STATUS } = require('../utils/constant');

// =======================
// CREATE MOVIE
// =======================
const createMovie = async (req, res) => {
    try {
        const response = await movieService.createMovie(req.body);

        return res.status(STATUS.CREATED).json({
            success: true,
            message: "Successfully created the movie",
            data: response,
            err: {}
        });

    } catch (error) {
        console.log("🔥 MOVIE CONTROLLER ERROR (CREATE):", error);

        return res.status(error.code || 500).json({
            success: false,
            message: error.message || error.err || "Something went wrong",
            data: {},
            err: error
        });
    }
};

// =======================
// DELETE MOVIE
// =======================
const deleteMovie = async (req, res) => {
    try {
        const response = await movieService.deleteMovie(req.params.id);

        return res.status(STATUS.OK).json({
            success: true,
            message: "Successfully deleted the movie",
            data: response,
            err: {}
        });

    } catch (error) {
        console.log("🔥 MOVIE CONTROLLER ERROR (DELETE):", error);

        return res.status(error.code || 500).json({
            success: false,
            message: error.message || error.err || "Something went wrong",
            data: {},
            err: error
        });
    }
};

// =======================
// GET MOVIE BY ID
// =======================
const getMovie = async (req, res) => {
    try {
        const response = await movieService.getMovieById(req.params.id);

        return res.status(STATUS.OK).json({
            success: true,
            message: "Movie fetched successfully",
            data: response,
            err: {}
        });

    } catch (error) {
        console.log("🔥 MOVIE CONTROLLER ERROR (GET):", error);

        return res.status(error.code || 500).json({
            success: false,
            message: error.message || error.err || "Something went wrong",
            data: {},
            err: error
        });
    }
};

// =======================
// UPDATE MOVIE
// =======================
const updateMovie = async (req, res) => {
    try {
        const response = await movieService.updateMovie(req.params.id, req.body);

        return res.status(STATUS.OK).json({
            success: true,
            message: "Movie updated successfully",
            data: response,
            err: {}
        });

    } catch (error) {
        console.log("🔥 MOVIE CONTROLLER ERROR (UPDATE):", error);

        return res.status(error.code || 500).json({
            success: false,
            message: error.message || error.err || "Something went wrong",
            data: {},
            err: error
        });
    }
};

// =======================
// GET ALL MOVIES
// =======================
const getMovies = async (req, res) => {
    try {
        const response = await movieService.fetchMovies(req.query);

        return res.status(STATUS.OK).json({
            success: true,
            message: "Movies fetched successfully",
            data: response,
            err: {}
        });

    } catch (error) {
        console.log("🔥 MOVIE CONTROLLER ERROR (GET ALL):", error);

        return res.status(error.code || 500).json({
            success: false,
            message: error.message || error.err || "Something went wrong",
            data: {},
            err: error
        });
    }
};

// =======================
module.exports = {
    createMovie,
    deleteMovie,
    getMovie,
    updateMovie,
    getMovies
};