const followModel = require("../models/follow.model")
const userModel = require("../models/user.model")



async function followUserController(req, res) {
    const followerUsername =req.user.username;   // like follower username
    const followeeUsername = req.params.username; //like following(jis ko follow kia jaRha) username c


    if(followerUsername == followeeUsername){
        return res.status(400).json({
            message: "You cannot follow yourself"
        })
    }


    const isFolloweeExists = await userModel.findOne({username: followeeUsername })
    if(!isFolloweeExists){
        return res.status(404).json({
            message: "User you are trying to follow does not exist"
        })
    }

    const isAlreadyFollowing = await followModel.findOne({
        follower: followerUsername,
        followee: followeeUsername
    })
    
    if(isAlreadyFollowing){
       return res.status(409).json({
            message: `You are already following ${followeeUsername}`,
            follow: isAlreadyFollowing
        })
    }



  const followRecord = await followModel.create({
        follower: followerUsername,
        followee: followeeUsername
    })

    res.status(201).json({
        message: `${followerUsername} is now following ${followeeUsername}`,
        follow: followRecord 
    })
    
}



async function unFollowUserController(req, res) {
    
    const followerUsername = req.user.username
    const followeeUsername = req.params.username


    const isUserFollowing = await followModel.findOne({
        follower: followerUsername,
        followee: followeeUsername
    })

    if(!isUserFollowing){
        return res.status(200).json({
            message: `You are not following ${followeeUsername}`
        })
    }

    await followModel.findByIdAndDelete(isUserFollowing._id)

    return res.status(200).json({
            message: `You are unfollowed ${followeeUsername}`
        })

}


module.exports = {
    followUserController,
    unFollowUserController
}