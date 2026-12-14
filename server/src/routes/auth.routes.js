const express = require("express")
const authController = require("../controllers/auth.controller")
const identifyUser = require("../middlewares/auth.middleware")

const authRouter = express.Router()


authRouter.post("/register", authController.registerController)

authRouter.post("/login", authController.loginController )


// GET /api/auth/get-me
// this api get the currently logged in users information
// Its access is private/protected
authRouter.get("/get-me", identifyUser, authController.getMeController)
module.exports = authRouter;