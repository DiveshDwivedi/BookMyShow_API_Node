const mongoose = require("mongoose");

const screenSchema = new mongoose.Schema({
    theaterId: {
    type: mongoose.Schema.ObjectId,
    ref: "Theater",
    required: true
  },

  name: {
    type: String, // e.g., "Screen 1", "Audi 2"
    required: true
  },
type: {
    type: String,
    enum: ["2D", "3D", "IMAX"],
    default: "2D"
  },
  totalSeats: {
    type: Number,
    required: true
  }  
})

const Screen = mongoose.model('Screen', screenSchema);

module.exports = Screen;