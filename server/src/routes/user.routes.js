const express = require('express');
const userController = require("../controllers/user.controller")
const identifyUser = require("../middlewares/auth.middleware")



const userRouter = express.Router()


// POST /api/users/follow/:userId   
// this api follow a user  and its access is Private
userRouter.post("/follow/:username", identifyUser ,userController.followUserController)


module.exports = userRouter;