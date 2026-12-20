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

async function  unLikePostController(req, res) {

        const username = req.user.username;
        const postId = req.params.postId;

        const isLiked = await likeModel.findOne({
            post: postId,
            user: username
        })

        if(!isLiked){
            return res.status(400).json({
                message: "Post did't like"
            })
        }

        await likeModel.findOneAndDelete({_id : isLiked._id })

        return res.status(200).json({
            message: "Post UnLike successfully"
        })



}

async function getFeedController(req, res){

    const user = req.user

    // populate("user") krne sa ab user ki id ki jaga user ka complete data aa jahe ga

    // agr app funciton ma async use krte ho to wo app ko aik promise return krne lag jata ha , and promise responce ma as a empty object treat hota ha, iska solution ma hm await Promise.all use krte ha, jisse promise ka result mil jahe ga. ya Promise.all wo sab promises ko resolve krta ha jo hm ne map function ma create kiye ha, or ye aik array return krta ha jisme sb resolved promises ka result hota ha.

    // map function ma post as a mongoose object aa rahe ha, and isma hm koi bhi property add nai kr skahte, .lean() is post ko mongoose object sa convert kr ka normal function ma convert kr deeta ha.

    //.sort({_id:-1}) mean ap id ki base pr order ko change kr rahe ho 
    const posts =await Promise.all((await postModel.find().sort({_id:-1}).populate("user").lean()) 
    .map(async (post) => { 
            
        const isLiked = await likeModel.findOne({
            user: user.username,
            post: post._id            
        })

        // post.isLiked = isLiked
        post.isLiked = Boolean(isLiked)

        return post
    }))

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
    unLikePostController,
    getFeedController
}

