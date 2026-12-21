const express = require('express');
const userController = require("../controllers/user.controller")
const identifyUser = require("../middlewares/auth.middleware")



const userRouter = express.Router()


// @routes=> POST /api/users/follow/:username  
// @description=>this api follow a user  and its access is Private
userRouter.post("/follow/:username", identifyUser ,userController.followUserController)



userRouter.get("/follow/requests", identifyUser, userController.getFollowRequestsController)




userRouter.patch("/follow/accept/:requestId", identifyUser, userController.acceptFollowRequestController)


userRouter.patch("/follow/reject/:requestId", identifyUser, userController.rejectFollowRequestController)




userRouter.post("/unfollow/:username", identifyUser, userController.unFollowUserController)


userRouter.get("/followers", identifyUser, userController.getFollowersController)


userRouter.get("/following", identifyUser, userController.getFollowingController)





module.exports = userRouter;