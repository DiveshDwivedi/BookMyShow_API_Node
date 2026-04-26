const bookingMiddleware = require('../middlewares/booking.middlewares');
const authMiddleware = require('../middlewares/auth.middlewares')
const bookingController = require("../controllers/booking.controller");

const route = (app) => {
    app.post('/mba/api/v1/bookings',
        authMiddleware.isAuthenticated,
        bookingMiddleware.validateBookingCreateRequest,
        bookingController.create
    )

    app.patch('/mba/api/v1/booking/:id',
        authMiddleware.isAuthenticated,
        bookingMiddleware.canChangeStatus,
        bookingController.update
    )

    app.get('/mba/api/v1/booking',
        authMiddleware.isAuthenticated,
        bookingController.getBookings
    )

    app.get('/mba/api/v1/booking/all',
        authMiddleware.isAuthenticated,
        authMiddleware.isAdmin,
        bookingController.getAllBooking
    )

    app.get('/mba/api/v1/booking/:id',
        authMiddleware.isAuthenticated,
        bookingController.getBookingById
    )
}

module.exports = route;