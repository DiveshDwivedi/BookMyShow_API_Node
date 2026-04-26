const {errorResponseBody} = require('../utils/responseBody');

const validateTheaterCreateRequest = async (req, res, next) => {
    //validate the presence of mandatory fields
    if(!req.body.name){
        errorResponseBody.err = "Theater name is required";
        return res.status(422).json(errorResponseBody);
    }

    if(!req.body.pincode){
        errorResponseBody.err = "Theater pincode is required";
        return res.status(422).json(errorResponseBody);
    }

    if(!req.body.city){
        errorResponseBody.err = "Theater city is required";
        return res.status(422).json(errorResponseBody);
    }

    if(!req.body.name || req.body.name.length < 5){
        errorResponseBody.err = "Theater name must be at least 5 characters long";
        return res.status(422).json(errorResponseBody);
    }
    //everything is fine...
    next();
}

const validateUpdateMoviesRequest = async (req, res, next) => {
    // validattion of insert parameter
    if(req.body.insert == undefined) {
        errorResponseBody.err = "The insert parameter is missing in the request";
        return res.status(400).json(errorResponseBody);
    }
    // validate movieIds presence
    if(!req.body.movieIds) {
        errorResponseBody.err = "No movies present in the request to be updated in theatre";
        return res.status(400).json(errorResponseBody);
    }
    // validate if movieIds is an array or not
    if(!(req.body.movieIds instanceof Array)) {
        console.log(movieIds instanceof Array)
        errorResponseBody.err = "Expected array of movies but found something else";
        return res.status(400).json(errorResponseBody);
    }
    // validate if movieIds is empty or not
    if(req.body.movieIds.length == 0) {
        errorResponseBody.err = "No movies present in the array provided";
        return res.status(400).json(errorResponseBody);
    }
    // everything is fine
    console.log("EVERYTHING WORK FINE...")
    next();
}

module.exports = {
validateTheaterCreateRequest,
validateUpdateMoviesRequest}