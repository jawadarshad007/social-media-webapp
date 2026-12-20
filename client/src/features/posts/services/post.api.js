import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api/posts",
    withCredentials: true
})
export async function getFeed() {

    const responce = await api.get("/feed")
    return responce.data
     
}



export async function  createPost(imageFile, caption){
    // axios sa jab app ko frontend sa backend ma jab file bejhne hote ha, than you have to create formData 
    const formData = new FormData()
    formData.append("image", imageFile)
    formData.append("caption", caption)


    const responce = await api.post('/', formData)
    return responce.data
}