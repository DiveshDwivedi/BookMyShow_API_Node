const mongoose = require("mongoose");
const { BOOKING_STATUS } = require("../utils/constant");

const bookingSchema = new mongoose.Schema({
    theaterId : {
        type: [mongoose.Schema.Types.ObjectId],
        required: true,
        ref : 'theater'
    },
    movieId: {
        type: [mongoose.Schema.Types.ObjectId],
        required: true,
        ref : 'Movie'
    },
    userId :{
        type: [mongoose.Schema.Types.ObjectId],
        required: true,
        ref : 'User'
    },
    couponId :{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref : 'Coupon'
    },
    timing: {
        type: String,
        required:true
    },
    noOfSeats:{
        type: Number,
        required:true
    }, 
    totalCost:{
        type : Number
    },
    pdfPath: {
        data: Buffer,    // file location
        // required: true
      },
    format : {
            type: String
        }, 
    discountAmount: Number,
    finalAmount: Number,  
status: {
  type: String,
  required: true,
  enum: [
    BOOKING_STATUS.PENDING,
    BOOKING_STATUS.PROCESSING,
    BOOKING_STATUS.SUCCESS,
    BOOKING_STATUS.FAILED,     // ✅ ADD THIS
    BOOKING_STATUS.CANCELLED,
    BOOKING_STATUS.EXPIRED
  ],
  default: BOOKING_STATUS.PENDING
}
},{timestamps:true});

const Booking = new mongoose.model('Booking', bookingSchema)

module.exports = Booking;