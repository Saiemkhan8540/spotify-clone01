const mongoose = require('mongoose');


const musicSchema = new mongoose.Schema({
    uri:{
        type: String,
        required: true,
    },
    title: {
        type: String,
        require: true,
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        reduired: true,
    }
})


const musicModel = mongoose.model("music", musicSchema);