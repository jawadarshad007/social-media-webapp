const mongoose = require("mongoose")


const postSchema = new mongoose.Schema({
    caption: {
        type: String,
        default: ""
    },
    imgUrl: {
        type:String,
        required: [true, "imgUrl is required for creating an post"]
    },
    user:{
        type: mongoose.Schema.Types.ObjectId, //ObjectId MongoDB ki unique ID ka data type hai. 
        ref: "users", //Ye property batati hai ke ObjectId kis collection ko refer karti hai.
        required: [true, "User id is required for creating post" ]
    }
})

const postModel = mongoose.model("posts", postSchema)

module.exports = postModel;