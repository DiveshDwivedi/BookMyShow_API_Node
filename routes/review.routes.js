const reviewController = require('../controllers/review.controller');
const reviewMiddleWare = require('../middlewares/review.middlewares')
const authMiddleware = require('../middlewares/auth.middlewares')

const route = (app) => {

    app.post('/mba/api/v1/auth/review', 
        authMiddleware.isAuthenticated,
        reviewMiddleWare.verifyReviewCreateRequest,
        reviewController.createReview);
        
    // ✅ Get all reviews for a movie (with pagination, filters)
    app.get("/mba/api/v1/auth/review/movies/:movieId/reviews", 
        authMiddleware.isAuthenticated,
        reviewController.getMovieReviews);
        
    app.get('/mba/api/v1/auth/review/:id',
        authMiddleware.isAuthenticated,
        reviewController.getReview
        )

     app.put('/mba/api/v1/auth/review/:id',
        authMiddleware.isAuthenticated,
        reviewController.updateReview
        )

    app.patch('/mba/api/v1/auth/review/:id',
        authMiddleware.isAuthenticated,
        reviewController.updateReview
        )

    app.delete('/mba/api/v1/auth/review/:id',
        authMiddleware.isAuthenticated,
        reviewController.deleteReview
        )
}

module.exports = route;