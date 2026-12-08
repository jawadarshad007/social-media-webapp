const express = require("express")
const userModel = require("../models/user.model")
const crypto = require("crypto")
const jwt = require("jsonwebtoken")


const authRouter = express.Router()


authRouter.post("/register",async (req,res)=>{
    const {username, email, password, bio, profileImage} = req.body;

    // const isUserExistByEmail = await userModel.findOne({email})
    // if(isUserExistByEmail){
    //     return res.status(409).json({
    //         message: "User already exist with same email"
    //     })
    // }

    // const isUserExistByUsername = await userModel.find({username})
    // if(isUserExistByUsername){
    //     return res.status(409).json({
    //         message: "User already exist with same username"
    //     })
    // }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [   // Iska matlab hai ke diye gaye multiple conditions mein se koi aik condition bhi true ho, to document return kar do.
            {username},
            {email}
        ]
    })

    if(isUserAlreadyExists){
        console.log(isUserAlreadyExists)
        return res.status(409).json({
          message: "User already exists" + (isUserAlreadyExists.email == email ? "Email alredy exists" : "Username already exists")  
        })
    }


    const hash = crypto.createHash('sha256').update(password).digest('hex')

    const user = await userModel.create({
        username,
        email,
        password: hash,
        bio,
        profileImage

    })


    const token = jwt.sign({
        // idr hm wo data laate hn jo user ka ho and unique ho
        id: user._id    
    }, process.env.JWT_SECRET,
    {
        expiresIn : "1d"
    } 
    )

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user: {
            username: user.username,
            email: user.email,
            bio: user.bio,
            profileImage: user.profileImage
        }
    })



})

authRouter.post("/login", async (req,res)=>{
    const {username, email, password} = req.body;

    // user in 2non ma sa kisi 1 sa login kr skhata ha
    // 1. username + password
    // 2. email + password

    // in ma sa aik bhi agr user nai enter kre ga iski jaga undefined aye ga
    const user = await userModel.findOne({
        $or: [
            {
                username: username 
            },
            {
                email: email
            }
        ]
    })


    if(!user){
        return res.status(404).json({
            message: "User not found    "
        })
    }

    const hash = crypto.createHash('sha256').update(password).digest('hex')

    const isPasswordValid = hash == user.password

    if(!isPasswordValid){
        res.status(401).json({
            message : "Invalid password"
        })
    }

    const token = jwt.sign(
        {
            id: user._id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    )

    res.cookie("token", token)

    res.status(200).json({
        message: "User loggedIn successfully",
        user: {
            username: user.username,
            email: user.email,
            bio: user.bio,
            profileImage: user.profileImage

        }



    })

})
module.exports = authRouter;