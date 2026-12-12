const mongoose = require("mongoose")

const followSchema = new mongoose.Schema({
    follower: {
        type: String,
        required: [true, "Follower is required"]
    },
    followee:{
        type: String,
        required: [true, "Followee is required"]
    } 
},{
    timestamps: true // it tells ya record/docunment kis time create hoa tha
})  

//it prevents duplicate follow relationships.
followSchema.index({ follower: 1, followee: 1}, {unique: true})
    




const followModel = mongoose.model("follows", followSchema)
module.exports = followModel;