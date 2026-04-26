const { errorResponseBody, successResponseBody } = require('../utils/responseBody')
const bookingService = require('../services/booking.service');
const { STATUS } = require('../utils/constant');

const create = async (req, res) => {
    try {
        let userId = req.user;   
        const response = await bookingService.createBooking({...req.body, userId : userId});
        successResponseBody.message = "Booking created successfully...";
        successResponseBody.data = response;
    //    successResponseBody.data = res.json('application/pdf');
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
        console.log((error));
        if(error.err){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error.err;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const update = async (req, res) =>{
    try{
    const response = await bookingService.updateBooking(req.body, req.params.id);
    successResponseBody.message = "Successfully updated the booking";
    successResponseBody.data = response;
    return res.status(STATUS.OK).json(successResponseBody);
    }catch(error){
        if(error.err){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error.err;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

 
const getBookings = async(req, res) => {
    try {
        const response = await bookingService.getBooking({userId : req.user});
        console.log(response); 
        successResponseBody.message = "Successfully fetched the booking";
        successResponseBody.data = response;
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
        if(error.err){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error.err;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const getAllBooking = async(req, res) => {
    try{
    const response = await bookingService.getAllBookings();
    successResponseBody.message = "Successfully fetched the bookings";
    successResponseBody.data = response;
    return res.status(STATUS.OK).json(successResponseBody);
    }catch(error){
        errorResponseBody.err = error.err;
        if(error.err){
            return res.status(error.code).json(errorResponseBody);
        }
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const getBookingById = async(req, res) => {
    try {
        const response = await bookingService.getBookingById(req.params.id, req.user); 
        successResponseBody.message = "Successfully fetched the data ";
        successResponseBody.data = response;
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
        errorResponseBody.err = error.err;
        if(error.err){
            return res.status(error.code).json(errorResponseBody);
        }
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}


module.exports = {
    create, update, getBookings, getAllBooking, getBookingById
}