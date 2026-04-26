const couponController = require("../controllers/coupon.controller");
const authMiddlewares = require('../middlewares/auth.middlewares');

const route = (app) => {

    app.post('/mba/api/v1/auth/coupon',
        authMiddlewares.isAuthenticated,
        couponController.createCoupon);

    app.put('/mba/api/v1/auth/coupon/:id',
         authMiddlewares.isAuthenticated,
        couponController.updateCoupon)
    
    app.patch('/mba/api/v1/auth/coupon/:id',
        authMiddlewares.isAuthenticated,
        couponController.updateCoupon
    )    

    app.get('/mba/api/v1/auth/coupon/:id', 
        authMiddlewares.isAuthenticated, 
        couponController.getCouponById);

    app.delete('/mba/api/v1/auth/coupon/:id', 
        authMiddlewares.isAuthenticated, 
        couponController.deleteCoupon);
        
}

module.exports = route;