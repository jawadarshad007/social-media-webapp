const postModel = require("../models/post.model")
const ImageKit = require("@imagekit/nodejs")
const {toFile} = require("@imagekit/nodejs")



const imagekit = new ImageKit({
    privatekey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function createPostController(req,res){
    // console.log(req.body, req.file) // client side sa file, server pr hm req.file ma recieve krte hn.

    // this code send image from server to imagekit
    const file =await imagekit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer), "file"),
        fileName: "Test"
    })

    res.send(file)
}


module.exports = {
    createPostController
}