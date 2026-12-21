

import React from 'react'

const UserListItem = ({user}) => {
  return (
    <div className='user-list-item'>

        <img src={user.profileImage} alt={user.username} />

        <div className='user-info'>
            <h4>{user.username}</h4>
            <p>{user.bio || "No bio available"}</p>
        </div>

      
    </div>
  )
}

export default UserListItem
