const { errorResponseBody, successResponseBody } = require('../utils/responseBody')
const couponService = require('../services/coupon.service');
const { STATUS } = require('../utils/constant');

const createCoupon = async (req, res) => {
    try {
        let userId = req.user;
        const response = await couponService.createCoupon({...req.body, userId : userId});
        successResponseBody.message = "Coupon created successfully";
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

const updateCoupon = async (req, res) => {
    try {
        const response = await couponService.updateCoupon(req.params.id, req.body);
        successResponseBody.message = 'coupong updated successfully';
        successResponseBody.data = response;
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
        if(error.err){
        errorResponseBody.err = error.error
        return res.status(error.code).json(errorResponseBody);
        } 
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const getCouponById = async (req, res) => {
    try {
        const response = await couponService.getCouponById(req.params.id);
        successResponseBody.message = 'Coupon fetched successfully';
        successResponseBody.data = response;
        return res.status(STATUS.OK).json(successResponseBody);    
    } catch (error) {
        if(error.err){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const deleteCoupon = async(req, res) => {
    try {
        const response = await couponService.deleteCoupon(req.params.id);
        successResponseBody.message = "coupon deleted successfully..";
        successResponseBody.data = response;
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
        if(error.err){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

module.exports = {createCoupon, updateCoupon, getCouponById, deleteCoupon};