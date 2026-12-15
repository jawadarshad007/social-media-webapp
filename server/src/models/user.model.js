const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "User name is already exist"],
        required: [true, "User name is required"]
    },
    email: {
        type: String,
        unique: [true, "Email already exists"],
        required: [true, "Email is required"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        select: false // is saa ab ap DB sa password read hi nai kr skahte.
    },
    bio: String,
    profileImage:{
        type: String,
        default: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
    },
    //mongodb ma aik id 12-bytes ki space laate ha and aik user ka agr millions ma followers hn to srf is ka ids ka size GBs ma ponch jata ha, and mongodb ka aik document ka size 16MB maximum hota ha. is lia hm below arrays ka use nai kr skahte.Is ka lia hm new model banate hn
    // Here solution is Edge collection
    // followers: [{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: "users"
    // }],
    // following:[{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: "users"
    // }]   
})


const userModel = mongoose.model("users", userSchema)

module.exports = userModel;