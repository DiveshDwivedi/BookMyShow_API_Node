const mongoose = require("mongoose");
const { PAYMENT_STATUS } = require("../utils/constant");

const paymentSchema = new mongoose.Schema({
    bookingId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref : 'Booking'
    },
    amount :{
        type: Number,
        required:true
    },
status: {
  type: String,
  enum: {
    values: [
      PAYMENT_STATUS.SUCCESS,
      PAYMENT_STATUS.FAILED,
      PAYMENT_STATUS.PENDING,
      PAYMENT_STATUS.PROCESSING
    ]
  },
  default: PAYMENT_STATUS.PENDING
}
}, {timestamps: true});

const payment = new mongoose.model("Payment", paymentSchema);

module.exports = payment;