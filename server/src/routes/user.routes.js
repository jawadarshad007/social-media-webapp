const express = require('express');
const userController = require("../controllers/user.controller")
const identifyUser = require("../middlewares/auth.middleware")



const userRouter = express.Router()


// @routes=> POST /api/users/follow/:username  
// @description=>this api follow a user  and its access is Private
userRouter.post("/follow/:username", identifyUser ,userController.followUserController)



userRouter.post("/unfollow/:username", identifyUser, userController.unFollowUserController)

module.exports = userRouter;