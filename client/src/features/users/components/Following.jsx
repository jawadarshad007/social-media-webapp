import UserListItem from "./UserListItem";

const Following = ({ following, loading }) => {

    if (loading) {
        return <p>Loading following...</p>;
    }

    return (
        <div className="following-section">

            <h3>Following ({following.length})</h3>

            {
                following.length === 0 ? (
                    <p>You are not following anyone yet.</p>
                ) : (
                    following.map((user) => (
                        <UserListItem
                            key={user.username}
                            user={user}
                        />
                    ))
                )
            }

        </div>
    )
}

export default Following;