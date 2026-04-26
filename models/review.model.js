const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    movieId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    title: {
      type: String,
      trim: true,
      maxlength: 100
    },
    comment: {
      type: String,
      trim: true,
      maxlength: 1000
    },
    likesCount: {
      type: Number,
      default: 0
    },
    isEdited: {
      type: Boolean,
      default: false
    },
    status: {
      type: String,
      enum: ["ACTIVE", "HIDDEN", "REPORTED"],
      default: "ACTIVE"
    },
    isVerified: {
      type: Boolean,
      default: false // true if user booked ticket
    }
  },
  {
    timestamps: true // adds createdAt & updatedAt
  }
);

// ✅ One user can review a movie only once
reviewSchema.index({ userId: 1, movieId: 1 }, { unique: true });

// ✅ Fast lookup for movie reviews
reviewSchema.index({ movieId: 1 });

// ✅ Sorting (latest reviews first)
reviewSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Review", reviewSchema);