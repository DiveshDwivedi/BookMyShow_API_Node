const { STATUS } = require("../utils/constant");
const ObjectId = require('mongoose').Types.ObjectId;
const { errorResponseBody } = require("../utils/responseBody");


const verifyPaymentCreateRequest = async(req, res, next) => {
    //validate booking id request
    if(!req.body.bookingId){
        errorResponseBody.err = 'No booking id recieved';
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }

    //validate correct bookingId
    //if(!objectId.isValid(req.body.bookingId)){P
    if(!ObjectId.isValid(req.body.bookingId)) {
        errorResponseBody.err = 'Invalid booking id';
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }

    //validate amount presence
    if(!req.body.amount){
        console.log("validate amount")
        errorResponseBody.err = 'No amount sent';
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    next();
}

module.exports = {
    verifyPaymentCreateRequest
};