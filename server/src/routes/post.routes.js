const express = require("express")
const postRouter = express.Router()
const postController = require("../controllers/post.controller")
const multer = require("multer")
const upload = multer({storage: multer.memoryStorage()})
const identifyUser = require("../middlewares/auth.middleware")



// Post API => /api/post  ---ya API protected ho gye mean jis user ka pass valid token hoga sirf wohi user is API ko access kr skahta ha .
// req.body => {caption, image-file}

postRouter.post("/",upload.single("image"), identifyUser , postController.createPostController)



// get  /api/posts/  --- ya API protected ho gye mean jis user ka pass valid token hoga sirf wohi user is API ko access kr skahta ha .
//is ma jo bhi user request kre ga uski tamam posts ka data return hoga.
postRouter.get("/", identifyUser , postController.getPostController)




// get   /api/posts/details/:postId
// return details about specific post with the id, also checks weather the post belong to the user that the request come from
postRouter.get("/details/:postId", identifyUser , postController.getPostDetailsController)



// POST /api/posts/like/:postId
//like a post with the id provided in the request params
postRouter.post("/like/:postId", identifyUser , postController.likePostController)

postRouter.post("/unLike/:postId", identifyUser, postController.unLikePostController )

// GET api/posts/feed
// this Api gets all the posts in the DB, its access is private
postRouter.get("/feed", identifyUser, postController.getFeedController)

module.exports = postRouter;

