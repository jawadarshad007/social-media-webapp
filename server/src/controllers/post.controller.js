const postModel = require("../models/post.model")
const ImageKit = require("@imagekit/nodejs")
const {toFile} = require("@imagekit/nodejs")
const jwt = require("jsonwebtoken")
const likeModel = require("../models/like.model")



const imagekit = new ImageKit({
    privatekey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function createPostController(req,res){
    


    // this code send image from server to imagekit
    const file =await imagekit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer), "file"),
        fileName: "Test",
        folder: "social-media-webapp"
    })

    // res.send(file)
    // console.log(file.url)


    const post = await postModel.create({
        caption: req.body.caption,
        imgUrl: file.url,
        user: req.user.id
    })

    res.status(201).json({
        message: "Post created successfully.",
        post
    })
}


async function getPostController(req,res){

   

    const userId = req.user.id
    const posts  = await postModel.find({
        user: userId
    })

    res.status(200).json({
        message: "Posts fetched successfully",
        posts
    })
}




async function getPostDetailsController(req,res){
    
    
        const userId = req.user.id
        const postId = req.params.postId
        

        const post = await postModel.findById(postId)

        if(!post){
            return res.status(404).json({
                message: "Post not found"
            })
        }

        const isValidUser =  post.user.toString() === userId; //We convert the ObjectId into a string so both stirng values can be compared.
        console.log(post.user)
        console.log(userId)
        
        if(!isValidUser){
            return res.status(403).json({
                message: "Forbidden Content."
            })
        }

        res.status(200).json({
            message: "Post fetched successfully",
            post
        })
}



async function likePostController(req,res){
    
    const username = req.user.username;
    const postId = req.params.postId;
    
    const isPostExist = await postModel.findById( postId)
    if(!isPostExist){
        return res.status(404).json({
            message: "Post not found"
        })
    }

    const like = await likeModel.create({
        post: postId,
        user: username
    })

    res.status(200).json({
        message: "Post like successfully",
        like
    })

}



async function getFeedController(req, res){

    
    const posts = await postModel.find().populate("user") // populate("user") krne sa ab user ki id ki jaga user ka complete data aa jahe ga

    res.status(200).json({
        message: "Posts fetched successfully",
        posts
    })

}

module.exports = {
    createPostController,
    getPostController,
    getPostDetailsController,
    likePostController,
    getFeedController
}

