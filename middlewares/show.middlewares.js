const { STATUS } = require('../utils/constant');
const { errorResponseBody } = require('../utils/responseBody');
const ObjectId = require('mongoose').Types.ObjectId;

const validateCreateShowRequest = async (req, res, next) => {
    // validate theatreId
    if(!req.body.theaterId) {
        errorResponseBody.err = "No theaterId provided";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    if(!ObjectId.isValid(req.body.theaterId)) {
        errorResponseBody.err = "Invalid theatre id";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    // validate movie presence
    if(!req.body.movieId) {
        errorResponseBody.err = "No movie provided";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    if(!ObjectId.isValid(req.body.movieId)) {
        errorResponseBody.err = "Invalid movie id";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    // validate timing presence
    if(!req.body.timing) {
        errorResponseBody.err = "No timing provided";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    // validate noofseats presence
    if(!req.body.noOfSeats) {
        errorResponseBody.err = "No seat info provided";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    // validate price presence
    if(!req.body.price) {
        errorResponseBody.err = "No price information provided";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    next();
}

const validateShowUpdateRequest = async (req, res, next) => {
    if(req.body.theaterId || req.body.movieId) {
        errorResponseBody.err = "We cannot update theatre or movie for an already added show";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    next();
}

module.exports = {
    validateCreateShowRequest,
    validateShowUpdateRequest
}