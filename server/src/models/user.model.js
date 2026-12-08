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
        required: [true, "Password is required"]
    },
    bio: String,
    profileImage:{
        type: String,
        default: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
    }
})


const userModel = mongoose.model("users", userSchema)

module.exports = userModel;