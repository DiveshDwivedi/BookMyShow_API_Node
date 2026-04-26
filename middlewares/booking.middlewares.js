const { STATUS, USER_ROLE, USER_STATUS, BOOKING_STATUS } = require("../utils/constant");
const { errorResponseBody } = require("../utils/responseBody");
const objectId = require('mongoose').Types.ObjectId;
const theaterService = require('../services/theater.service');
const userService = require('../services/user.service');

const validateBookingCreateRequest = async (req, res, next) => {
    // validate the theatre id presence
    if(!req.body.theaterId) {
        errorResponseBody.err = "No theaterId id provided";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }

    // validate correct theatre id format
    if(!objectId.isValid(req.body.theaterId)) {
        errorResponseBody.err = "Invalid theaterId provided" 
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    if(!objectId.isValid(req.body.couponId)) {
        errorResponseBody.err = "Invalid CouponId provided" 
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }

    // check if theatre exists in database
    const theater = await theaterService.getTheaterById(req.body.theaterId);
    if(!theater) {
        errorResponseBody.err = "No theaterId found for the given id";
        return res.status(STATUS.NOT_FOUND).json(errorResponseBody);
    }

    // validate movie presence
    if(!req.body.movieId) {
        errorResponseBody.err = "No movie id present";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }

    // validate correct movie if format
    if(!objectId.isValid(req.body.movieId)) {
        errorResponseBody.err = "Invalid movie id format";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }

    // validate if movie is running in the theatre or not ? 
    //console.log(theater.movies.indexOf(req.body.movieId), req.body.movieId);
    if(theater.movies.indexOf(req.body.movieId) == -1) {
        errorResponseBody.err = "Given movie is not available in the requested theatre";
        return res.status(STATUS.NOT_FOUND).json(errorResponseBody);
    }

    // validate presence of timings
    if(!req.body.timing) {
        errorResponseBody.err = "No movie timing passed";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }

    // validate no of seats presence
    if(!req.body.noOfSeats) {
        errorResponseBody.err = "No seat provided";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }

    // request is correct
    next();

}

const canChangeStatus = async(req, res, next) => {
    const user = await userService.getUserById(req.user);
    if(user.userRole == USER_ROLE.customer && req.body.status && req.body.status != BOOKING_STATUS.cancelled){
        errorResponseBody.err = "You are not allowed to change the booking status";
        return res.status(STATUS.UNAUTHORISED).json(errorResponseBody);
    }
    next();f
}

module.exports = {
    validateBookingCreateRequest,
    canChangeStatus
}