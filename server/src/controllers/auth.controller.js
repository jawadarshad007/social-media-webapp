const userModel = require("../models/user.model")
const crypto = require("crypto")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs") // this package used to hash your password 






async function registerController(req,res){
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

                            // here 10 is called the Salt Rounds (Cost Factor).mean kitne layer of hashing ap ko perform krne ha                                   
    const hash =await bcrypt.hash(password, 10)
    const user = await userModel.create({
        username,
        email,
        password: hash,
        bio,
        profileImage

    })


    const token = jwt.sign({
        // idr hm wo data laate hn jo user ka ho and unique ho
        id: user._id,
        username: user.username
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
}






async function loginController(req,res){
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
    }).select("+password") // jis password ko hm na schema ma read krne sa roka tha, ya isse bhi force krta ha ka isko select kr ka laho


    if(!user){
        return res.status(404).json({
            message: "User not found    "
        })
    }

    

    const isPasswordValid = await bcrypt.compare(password, user.password) // it first covert login password to hash, than compare to your current password 

    if(!isPasswordValid){
        res.status(401).json({
            message : "Invalid password"
        })
    }

    const token = jwt.sign(
        {
            id: user._id,
            username: user.username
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
            profileImae: user.profileImage
        }
    })
}


async function getMeController(req, res){

    const userId = req.user.id

    const user = await userModel.findById(userId)

    res.status(200).json({
        message: "User Find",
        user: {
            username: user.username,
            email: user.email,
            bio: user.bio,
            profileImage: user.profileImage

        }
    })
}

module.exports = {
    registerController,
    loginController,
    getMeController
}