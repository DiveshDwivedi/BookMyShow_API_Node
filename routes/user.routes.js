const userController = require('../controllers/user.controller')
const authController = require('../controllers/auth.controller')
const userMiddleware = require('../middlewares/user.middlewares')
const authMiddleware = require('../middlewares/auth.middlewares');

const routes = (app) => {
    app.post('/mba/api/v1/user/signUp', 
        authMiddleware.validateSignupRequest,
        userController.signUp
    );

    app.post('/mba/api/v1/user/signIn', 
        authMiddleware.validateSignupRequest,
        authController.signIn
    )

    app.patch('/mba/api/v1/user/reset', 
        authMiddleware.isAuthenticated,
        authController.resetPassword)

    app.patch(
        '/mba/api/v1/user/:id',
        authMiddleware.isAuthenticated,
       userMiddleware.validateUpdateUserRequest,
       authMiddleware.isAdmin,
       userController.update
    )
}

module.exports = routes;