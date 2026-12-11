const express = require("express")
const postRouter = express.Router()
const postController = require("../controllers/post.controller")
const multer = require("multer")
const upload = multer({storage: multer.memoryStorage()})



// Post API => /api/post  ---ya API protected ho gye mean jis user ka pass valid token hoga sirf wohi user is API ko access kr skahta ha .
// req.body => {caption, image-file}

postRouter.post("/",upload.single("image"), postController.createPostController)



// get  /api/posts/  --- ya API protected ho gye mean jis user ka pass valid token hoga sirf wohi user is API ko access kr skahta ha .
//is ma jo bhi user request kre ga uski tamam posts ka data return hoga.
postRouter.get("/", postController.getPostController)


module.exports = postRouter;
