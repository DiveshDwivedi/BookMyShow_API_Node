const theaterService = require('../services/theater.service');
const { STATUS } = require('../utils/constant');
const { successResponseBody, errorResponseBody } = require('../utils/responseBody');
const sendMail = require('../services/email.service');

const createTheater = async (req, res) => {
    try {
        const response = await theaterService.createTheater(req.body);

        const successResp = Object.assign({}, successResponseBody);
        successResp.data = response;
        successResp.message = "Theater created successfully";

        return res.status(STATUS.CREATED).json(successResp);

    } catch (error) {
        if (error.err) {
            const errResp = Object.assign({}, errorResponseBody);
            errResp.err = error.err;
            return res.status(error.code || STATUS.BAD_REQUEST).json(errResp);
        }

        const errResp = Object.assign({}, errorResponseBody);
        errResp.err = error.message || error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errResp);
    }
};

const destroy = async (req, res) => {
    try {
        const response = await theaterService.deleteTheater(req.params.id);
        const successResp = Object.assign({}, successResponseBody);
        successResp.data = response;
        successResp.message = "Theater deleted successfully";
        return res.status(STATUS.OK).json(successResp);
    } catch (error) {
        const errResp = Object.assign({}, errorResponseBody);
        errResp.err = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errResp);
    }
}

// Get theater by id
const getTheater = async (req, res) => {
        try {
            const response = await theaterService.getTheaterById(req.params.id);
            const successResp = Object.assign({}, successResponseBody);
            successResp.data = response;
            return res.status(STATUS.OK).json(successResp);
        } catch (error) {
            if(error.err) {
                const errResp = Object.assign({}, errorResponseBody);
                errResp.err = error.err;
                return res.status(error.code).json(errResp);
            }
            const errResp = Object.assign({}, errorResponseBody);
            errResp.err = error;
            return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errResp);
        }
}

// =======================
// GET ALL THEATERS (PAGINATION)
// =======================
const getAllTheaters = async (req, res) => {
  try {
    const result = await theaterService.getAllTheaters(req.query);

    return res.status(STATUS.OK).json({
      success: true,
      message: "Theaters fetched successfully",
      data: result.data,
      pagination: result.pagination,
      err: {}
    });

  } catch (error) {
    return res.status(error.code || STATUS.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.err || error.message || "Something went wrong",
      data: {},
      err: error
    });
  }
};

const updateTheater = async (req, res) => {
    try {
        const response = await theaterService.updateTheater(req.params.id, req.body);  
        const successResp = Object.assign({}, successResponseBody);
        successResp.data = response;
        successResp.message = "Theater updated successfully";
        return res.status(STATUS.OK).json(successResp);
    } catch (error) {
        const errResp = Object.assign({}, errorResponseBody);
        errResp.err = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errResp);
    }
}

/**
 * 
 * @param {*} theaterId -> unique id to identify the theater to which we want to update the movies 
 * @param {*} movieId -> arrray of movie ids that are exprected to be update in theaters
 * @param {*} insert -> boolean value to identify whether we want to insert the movies in the existing list of movies or we want to remove those movies from the existing list of movies in the theater
 * @returns uopdated theater object with the updated list of movies in it
 */
const updateMovieInTheater = async (req, res) => {
    try {
        //insert means put true or false in the body
        const response = await theaterService.updateMoviesInTheater(
            req.params.id,
            req.body.movieIds,
            req.body.insert
        );
        
        if(req.body.insert == false){
            return res.status(STATUS.NOT_FOUND).json({message : "Can't inserts movies in theater"})
        }

        const successResp = Object.assign({}, successResponseBody);
        successResp.data = response;
        successResp.message = "Successfully updated movies in the theatre";
        return res.status(STATUS.OK).json(successResp);
    } catch (error) {
        if(error.err) {
            const errResp = Object.assign({}, errorResponseBody);
            errResp.err = error.err;
            return res.status(error.code).json(errResp);
        }
        const errResp = Object.assign({}, errorResponseBody);
        errResp.err = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errResp);
    }
}

const getMovies = async (req, res) => {
    try {
        const response = await theaterService.getMoviesInATheatre(req.params.id);
        successResponseBody.data = response;
        successResponseBody.message = "Successfully fetched the movies for the theatre";
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
        if(error.err) {
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const checkMovie = async (req, res) => {
    try {
        const response = await theaterService.checkMovieInATheatre(req.params.theatreId, req.params.movieId);

        successResponseBody.data = response;
        successResponseBody.message = "Successfully checked!!! movie is present in the theatre";
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
        if(error.err) {
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}


module.exports = {
    createTheater,
    destroy,
    getTheater,
    getAllTheaters,
    updateTheater,
    updateMovieInTheater,
    getMovies,
    checkMovie
}
