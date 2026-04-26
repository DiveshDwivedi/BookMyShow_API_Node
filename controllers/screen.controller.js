const screenService = require("../services/screen.service");
const { STATUS } = require("../utils/constant");
const { successResponseBody, errorResponseBody } = require("../utils/responseBody");

const createScreen = async (req, res) => {
    try {
        const response = await screenService.createScreen(req.body);
        successResponseBody.message = "Screen created successfully."
        successResponseBody.data = response;
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
        if(error.err){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody)
    }
}

const updateScreen = async (req, res) => {
    try {
        const response = await screenService.updateScreen(req.params.id, req.body);
        successResponseBody.message = "Screen updated successfully.."
        successResponseBody.data = response;
        return res.status(STATUS.OK).json(successResponseBody);
        } catch (error) {
        if(error.err){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const getBookingId = async (req, res) => {
    try {
        const response = await screenService.getScreenById(req.params.id);
        successResponseBody.message = 'Screen fetched successfully';
        successResponseBody.data = response;
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
        if(error.err){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

module.exports = { createScreen, updateScreen, getBookingId}