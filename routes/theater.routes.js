const theaterController = require('../controllers/theater.controller');
const theaterMiddleware = require("../middlewares/theater.middlewares");
const authMiddleware = require("../middlewares/auth.middlewares");

const theaterRoutes = (app) => {

    app.post('/mba/api/v1/theater',
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        theaterMiddleware.validateTheaterCreateRequest,
        theaterController.createTheater
    );

    app.delete('/mba/api/v1/theater/:id',
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        theaterController.destroy   // ✅ FIXED (was destroy)
    );

    app.get('/mba/api/v1/theater/:id',
        theaterController.getTheater
    );

    app.get('/mba/api/v1/theater',
        theaterController.getAllTheaters  // ✅ FIXED (was getTheaters)
    );

    app.patch('/mba/api/v1/theater/:id',
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        theaterController.updateTheater   // ⚠️ FIX (was updateMovieInTheater wrong usage)
    );

    app.put('/mba/api/v1/theater/:id',
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        theaterMiddleware.validateUpdateMoviesRequest,
        theaterController.updateTheater
    );

    app.patch('/mba/api/v1/theater/:id/movies',
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        theaterMiddleware.validateUpdateMoviesRequest,
        theaterController.updateMovieInTheater
    );

    app.get('/mba/api/v1/theater/:id/movies',
        theaterController.getMovies
    );

    app.get('/mba/api/v1/theater/:theatreId/movies/:movieId',
        theaterController.checkMovie
    );

};

module.exports = theaterRoutes;