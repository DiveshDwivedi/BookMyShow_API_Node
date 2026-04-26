const showService = require('../services/show.service');
const { STATUS } = require('../utils/constant');
const { errorResponseBody, successResponseBody } = require('../utils/responseBody');

const create = async(req, res) => {
    try {
        const response = await showService.createShow(req.body);
        successResponseBody.message = "Show created successfully";
        successResponseBody.data = response;
        return res.status(STATUS.CREATED).json(successResponseBody); 
    } catch (error) {
        if(error.err){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        throw error;
    }
}

const getShows = async(req, res) => {
    try {
        const response = await showService.getShows(req.query);
        successResponseBody.message = "Show fetched successfully";
        successResponseBody.data = response;
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
        if(error.err){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        throw error;
    }
}

const getShow = async (req, res) => {
    try {
        const response = await showService.getShowById(req.params.id);
        successResponseBody.message  = "Show fetched successfully";
        successResponseBody.data = response;
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
        if(error.err){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        throw error;
    }
}

const deleteShow = async (req, res) => {
    try {
        const response = await showService.deleteShowById(req.params.id);
        successResponseBody.message = "Show deleted successfully"; 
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

const updateShow = async (req, res) => {
    try {
        const response = await showService.updateShowById(req.params.id, req.body);
        successResponseBody.message = "Show updated successfully";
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

module.exports = {
    create, getShows, getShow, deleteShow, updateShow
}