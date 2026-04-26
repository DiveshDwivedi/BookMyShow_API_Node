const movieController = require('../controllers/movie.controller');
const moviemidllewares = require('../middlewares/movie.midllewares');
const authMiddleware = require('../middlewares/auth.middlewares')

const routes = (app) => {
    //routes function take express app as a input and define all the routes here

    //CREATE
    app.post('/mba/api/v1/movies',
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        moviemidllewares.validateMovieCreateRequest, 
        movieController.createMovie
    );

    //DELETE
    app.delete('/mba/api/v1/movies/:id',
         movieController.deleteMovie);

    //READ
    app.get('/mba/api/v1/movies/:id',
        movieController.getMovie
        );

    //UPDATE    
    app.put('/mba/api/v1/movies/:id', 
        authMiddleware.isAuthenticated, 
        authMiddleware.isAdminOrClient,
        movieController.updateMovie
            );

    //UPDATE PARTIAL
    app.patch('/mba/api/v1/movies/:id',
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        movieController.getMovie);


    // READ all
    app.get(
        '/mba/api/v1/movies',
        movieController.getMovies
    );

}

module.exports = routes;