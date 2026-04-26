const express = require('express');
const bodyParser = require('body-parser');
const env = require('dotenv');
const mongoose = require('mongoose');
const app = express();
const { connectRedis } = require("./config/redis");
const rateLimit = require("express-rate-limit");

//rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests, try again later."
});

app.use(limiter);

const MovieRoutes = require('./routes/movie.routes');
const TheaterRoutes = require('./routes/theater.routes');
const AuthRoutes = require('./routes/auth.routes');
const UserRoutes = require('./routes/user.routes')
const BookingRoutes = require('./routes/booking.routes')
const ShowRoutes = require('./routes/show.routes');
const PaymentRoutes = require('./routes/payment.routes')
const CouponRoutes = require('./routes/coupon.routes')
const ScreenRoutes = require('./routes/screen.routes')
const ReviewRoutes = require('./routes/review.routes')

env.config();

const PORThttps = process.env.PORT || 3000;

//configure body parser middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


MovieRoutes(app); // invoking movie routes and passing app instance
TheaterRoutes(app); // invoking theater routes and passing app instance
AuthRoutes(app); // invoking auth routes and passing app instance
UserRoutes(app); // invoking User routes and passing app instance
BookingRoutes(app); // invoking Booking routes and passing app instance
ShowRoutes(app); // invoking the Show routes and passing app instance
PaymentRoutes(app); // invoking the payment rooutes and passing app instance
CouponRoutes(app); // ""
ScreenRoutes(app); // ""
ReviewRoutes(app);

app.listen(PORThttps, async () => {
  console.log(`Example app listening on port ${PORThttps}`)
  try {
    await mongoose.connect(process.env.DB_URL);
    // Connect Redis
    connectRedis();
    console.log('Connected to MongoDB', process.env.DB_URL);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
})
