import axios from "axios";


const api = axios.create({
    baseURL: "http://localhost:3000/api/users",
    withCredentials: true
})


export async function  getFollowers() {

    const responce = await api.get("/followers")
    return responce.data
}



export async function getFollowing() {

    const response = await api.get("/following");

    return response.data;
}