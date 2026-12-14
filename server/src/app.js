const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")



const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    credentials: true, //taake backend server client side pa cookies ko set kr saake
    origin: "http://localhost:5173"
}))

// Required Routes
const authRouter = require("../src/routes/auth.routes")
const postRouter = require("./routes/post.routes")
const userRouter = require("./routes/user.routes")  

//  Using routes
app.use("/api/auth", authRouter)
app.use("/api/posts", postRouter)
app.use("/api/users", userRouter)

module.exports = app
