const postModel = require("../models/post.model")


async function createPostController(req,res){
    console.log(req.body, req.file) // client side sa file, server pr hm req.file ma recieve krte hn.
}


module.exports = {
    createPostController
}