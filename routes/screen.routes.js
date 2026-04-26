const authMiddleware = require('../middlewares/auth.middlewares')
const screenController = require("../controllers/screen.controller");

const route = (app) => {
    app.post('/mba/api/v1/screen', 
        authMiddleware.isAuthenticated,
        authMiddleware.isAdmin,
        screenController.createScreen
    )

    app.put('/mba/api/v1/screen/:id',
        screenController.updateScreen
    )

    app.patch('/mba/api/v1/screen/:id',
        screenController.updateScreen
    )

    app.get('/mba/api/v1/screen/:id', 
        screenController.getBookingId)

}

module.exports = route;