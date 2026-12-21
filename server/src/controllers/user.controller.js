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

    const existingFollow = await followModel.findOne({
        follower: followerUsername,
        followee: followeeUsername
    })
    
    if(existingFollow){
       
        if(existingFollow.status === "pending"){
             return res.status(409).json({
            message: "Follow request already sent"
        })
       }

       if(existingFollow.status === "accepted"){
            return res.status(409).json({
                message: `You are already following ${followeeUsername}`
            })
       }

      if (existingFollow.status === "rejected") {
        return res.status(409).json({
            message: "Your previous follow request was rejected"
        });
        }
    }



  const followRecord = await followModel.create({
        follower: followerUsername,
        followee: followeeUsername
    })

    res.status(201).json({
       message: `Follow request sent to ${followeeUsername}`,
        follow: followRecord 
    })
    
}



async function getFollowRequestsController(req, res){

    const username = req.user.username;


   const followRequests = await followModel.find({
        followee: username,
        status: "pending"
    })

    if(!followRequests || followRequests.length === 0){
        return res.status(404).json({
            message: "No pending follow requests found"
        })
    }

     return res.status(200).json({
        message: "Follow requests fetched successfully",
        requests: followRequests
    })
}




async function acceptFollowRequestController(req, res){

     const username = req.user.username;
     const requestId = req.params.requestId;


     const followRequest = await followModel.findOne({
        _id: requestId,
        followee: username,
        status: "pending"
     })

     if (!followRequest) {
        return res.status(404).json({
            message: "Pending follow request not found"
        });
    }


    followRequest.status = "accepted"
    await followRequest.save()

    return res.status(200).json({
        message: "Follow request accepted successfully",
        follow: followRequest
    });
}



async function rejectFollowRequestController(req, res) {

    const username = req.user.username;
    const requestId  = req.params.requestId;

    const followRequest = await followModel.findOne({
        _id: requestId,
        followee: username,
        status: "pending"
    });

    if (!followRequest) {
        return res.status(404).json({
            message: "Pending follow request not found"
        });
    }

    followRequest.status = "rejected";

    await followRequest.save();

    return res.status(200).json({
        message: "Follow request rejected successfully",
        follow: followRequest
    });
}






async function unFollowUserController(req, res) {
    
    const followerUsername = req.user.username
    const followeeUsername = req.params.username


    const isUserFollowing = await followModel.findOne({
        follower: followerUsername,
        followee: followeeUsername,
        status: "accepted"
    })

    if(!isUserFollowing){
        return res.status(404).json({
            message: `You are not following ${followeeUsername}`
        })
    }

    await followModel.findByIdAndDelete(isUserFollowing._id)

    return res.status(200).json({
            message: `You are unfollowed ${followeeUsername}`
        })

}


async function getFollowersController(req, res){

    const username = req.user.username;

    const followRecords = await followModel.find({
        followee: username,
        status: "accepted"
    })

    const followerUsername = followRecords.map( record => record.follower );


    const followers = await userModel.find({
        username : {$in:  followerUsername} // $in operator mean Mujhe woh users find karke do jin ka username is array mein present hai.        
    }).select("username bio profileImage") // means user document ki sirf ye 3 properties chahiye


    return res.status(200).json({
        message: "Followers fetched successfully",
        count: followers.length,
        followers
    });

}


async function getFollowingController(req, res){

    const username = req.user.username;

    const followRecords = await followModel.find({
        follower: username,
        status: "accepted"
    })


    const followingUsernames = followRecords.map( record => record.followee)

    const following  = await userModel.find({
        username: {$in: followingUsernames}
    }).select("username bio profileImage")


      return res.status(200).json({
        message: "Following fetched successfully",
        count: following.length,
        following
    });
}

module.exports = {
    followUserController,
    getFollowRequestsController,
    acceptFollowRequestController,
    rejectFollowRequestController,
    unFollowUserController,
    getFollowersController,
    getFollowingController

}