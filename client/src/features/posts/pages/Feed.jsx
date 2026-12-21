import { useEffect } from "react"
import Post from "../components/Post"
import { usePost } from "../hook/usePost"
import "../style/Feed.scss"
import Nav from "../../shared/components/Nav"
import { useUsers } from "../../users/hooks/useUsers"
import Followers from "../../users/components/Followers"
import Following from "../../users/components/Following"


const Feed = () => {

    const {feed, handleGetFeed, loading, handleLike, handleUnLike} = usePost()

    const {followers, following, loading: usersLoading, errors, handleGetFollowers, handleGetFollowing} = useUsers()

    useEffect(()=>{
        handleGetFeed()
    }, [])

    useEffect(()=>{
        handleGetFollowers(),
        handleGetFollowing()
    }, [])

    if(loading || !feed){
        return (
            <main><h1>Feed is loading...</h1></main>
        )
    }

    console.log(feed)
    console.log("Followers:", followers);
console.log("Following:", following);

  return (
   <main className='feed-page'>
    <Nav/>  
    <div className="feed">
        <div className="posts">
        
        {
            feed.map((post)=>{
                return <Post user={post.user} post={post} loading={loading} handleLike={handleLike} handleUnLike={handleUnLike}/>
            })
        }

        </div>

        <aside className="feed-sidebar">

        <Followers followers={followers} loading={usersLoading} />

        <Following  following={following} loading={usersLoading} />

        </aside>


    </div>
   </main>
  )
}

export default Feed
