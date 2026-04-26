const { STATUS } = require("../utils/constant");
const ObjectId = require('mongoose').Types.ObjectId;
const { errorResponseBody } = require("../utils/responseBody");


const verifyReviewCreateRequest = async(req, res, next) => {
    
    //validate booking id request
    if(!req.body.movieId){
        errorResponseBody.err = 'No movie id recieved';
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    
    if (typeof req.body.rating !== "number" || req.body.rating < 1 || req.body.rating > 5) {
        return res.status(400).json({
            err: "Rating must be between 1 and 5"
        });
    }
    next();
}

module.exports = {
    verifyReviewCreateRequest
};