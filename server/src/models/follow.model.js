const mongoose = require("mongoose")

const followSchema = new mongoose.Schema({
    follower: {
        type: String,
        required: [true, "Follower is required"]
    },
    followee:{
        type: String,
        required: [true, "Followee is required"]
    },
    status:{
        type: String,
        default: "pending",
        enum: { // enum mean status propety ki kaya kaya value ho skhate ha
            values: ["pending", "accepted", "rejected"],
            message: "Status can only be pending, accepted and rejected"
        }
    }
},
{
    timestamps: true // it tells ya record/docunment kis time create hoa tha
})  

//it prevents duplicate follow relationships.
followSchema.index({ follower: 1, followee: 1}, {unique: true})
    




const followModel = mongoose.model("follows", followSchema)
module.exports = followModel;