const showController = require('../controllers/show.controller')
const authMiddleware = require('../middlewares/auth.middlewares')
const showMiddleware = require('../middlewares/show.middlewares')

const route = (app) => {

    app.post('/mba/api/v1/show',
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        showMiddleware.validateCreateShowRequest,
        showController.create
     )

    app.get('/mba/api/v1/show',
        showController.getShows
    )

    app.get('/mba/api/v1/show/:id', 
        showController.getShow
    );

    app.delete('/mba/api/v1/show/:id', 
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        showController.deleteShow
    )

    app.patch('/mba/api/v1/show/:id',
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        showController.updateShow
    )
}

module.exports = route;