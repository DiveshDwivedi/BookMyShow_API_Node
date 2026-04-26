const mongoose = require("mongoose");

const showSchema = new mongoose.Schema({
    theaterId : {
        type: mongoose.Schema.Types.ObjectId,
        required : true,
        ref : 'theater'
    },
    movieId : {
        type : mongoose.Schema.Types.ObjectId,
        required: true,
        ref : 'Movie'
    },
    timing : {
        type :String,
        required :true
    },
    noOfSeats : {
        type : Number,
        required : true
    },
    seatConfiguration: {
        type: String,
    },
    price:{
        type : Number,
        required : true
    },
}, {timestamps : true});

const show = mongoose.model('Show', showSchema);

module.exports = show


/*
showSeatConfig = {
  rows: [
    {
      number: 1,
      seats: [
        { number: 1, status: 0 },
        { number: 2, status: 0 }
      ]
    },
    {
      number: 2,
      seats: [
        { number: 1, status: 0 }
      ]
    }
  ]
}

Object
 └── rows (Array)
      └── row object
            └── seats (Array)
                  └── seat object

                  🔹 What Is He Traversing?

                
He is not just traversing an object.

He is traversing:

An object (showSeatConfig)

Inside it → an array (rows)

Inside each row → another array (seats)

Inside each seat → an object (seat.number, seat.status)
So it's:

👉 Object → Array → Object → Array → Object

That nesting makes it look complicated.

*/