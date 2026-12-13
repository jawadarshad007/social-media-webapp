const mongoose = require("mongoose")

const likeSchema = new mongoose.Schema({
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "posts",
        required: [true, "Post is required for like"]
    },
    user: {
        type: String,
        required: [true, "Username is required for like"]
    }
},{
    timestamps: true
})


likeSchema.index({ post: 1, user: 1}, {unique: true}) // it prevents duplicate likes for the same post by the same user

const likeModel = mongoose.model("likes", likeSchema)
module.exports = likeModel; 