const mongoose  = require('mongoose');

const theaterSchema = new mongoose.Schema({
    name : {
        type: String,
        required: true,
        minLength : 5
    },
    description: {
        type: String
    },
    city:{
        type:String,
        required:true
    },
    pincode : {
        type: Number,
        required: true
    }, 
    address : {
        type: String,
    }, 
    // owner : {
    //     type : mongoose.Schema.Types.ObjectId,
    //     required : true
    // },
    movies :{
        type: [mongoose.Schema.Types.ObjectId],
        ref : 'Movie'
    }
}, {timestamps: true});

const Theater = mongoose.model("theater", theaterSchema);
module.exports = Theater;