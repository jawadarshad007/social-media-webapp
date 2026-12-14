// ya feature ma ap ki API layer ha
// is ma Code hota ha ka kase ap ka frontend-backend sa communicate kre ga
// is file ma wo poora code likho gye ka kase authenticated sa related sra kaam jo backend sa ho ga 

import axios from "axios"
// we use axios feature to prevent repitative code 
const api = axios.create({
    baseURL: "http://localhost:3000/api/auth",
    withCredentials: true // ya cookies ko browser ma set krta ha jooka bydefault axios nai krta 
})

export async function register(username, email, password) {
    
    try {
    const responce= await api.post("/register", {
      username,
      email,
      password
    })
    return responce.data

    } 

    catch (error) {
        throw error
    }
}

export async function login(username, password) {
    
    try {
    const responce= await api.post("/login", {
      username,
      password
    })
        return responce.data
    } 
    
    catch (error) {
        throw error //means pass the error to the next level so that whoever called this function can handle it.
    }
}


export async function getMe() {
    
    try {
        const responce = await api.get("/get-me")
        return responce.data    
    }
    catch (error) {
        throw error
    }
}