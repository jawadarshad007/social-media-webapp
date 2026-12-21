import React from 'react'
import UserListItem from './UserListItem'

const Followers = ({followers, loading}) => {

    if(loading){
        return <main>
            <p>Loading followers...</p>
        </main>
    }
  return (
    <div className='followers-section'>

            <h3>Followers ({followers.length})</h3>

            {
                followers.length === 0 ? (<p>No followers yet.</p>) :
                (followers.map((user) => ( <UserListItem key={user.username} user={user}  /> )))
            }
    </div>
  )
}

export default Followers
