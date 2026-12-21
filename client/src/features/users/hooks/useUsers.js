import { useState } from "react"
import { getFollowers } from "../services/user.api";



export const useUsers = () => {


    const [followers, setFollowers] = useState([])
    const [following, setFollowing] = useState([])

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);


        async function  handleGetFollowers() {
            try{
                setLoading(true)
                setError(null)
                const data = await getFollowers();
                setFollowers(data.followers)
            }
            catch(error){
                 setError(error.response?.data?.message || "Failed to fetch followers");
            }
            finally 
            {
            setLoading(false);
            }
        }


        async function handleGetFollowing() {

        try {
            setLoading(true);
            setError(null);

            const data = await getFollowing();

            setFollowing(data.following);

        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch following");
        } finally {
            setLoading(false);
        }
    }


     return {
        followers,
        following,
        loading,
        error,
        handleGetFollowers,
        handleGetFollowing
    };

}
