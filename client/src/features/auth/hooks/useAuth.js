// is pa hm custom hooks create krte hn, jo hamari state layer ko manage krne ma help krta ha
// is ka kaam hota ha, API ko manage krna and jab api ka responce aa jahe ga isko hm kase store krn gyn hm state layer ka through

import { useContext } from "react";
import { AuthContext } from "../auth.context";
import {register, login, getMe } from "../services/auth.api"



// custom hook
export function useAuth(){
    const context = useContext(AuthContext)

    const {user, setUser, loading, setLoading} = context;

 
     const handleLogin = async (username, password)=> {
        setLoading(true)
       try {
         const responce =await login(username, password)
        setUser(responce.user)
       } 
       catch (error){
        console.log(error)
       }
       finally{
        setLoading(false) 
       }
    }   


    const handleRegister = async (username, email, password)=>{
        setLoading(true)

        try{
            const responce = await register(username, email, password)
            setUser(responce.user)
        }
        catch(error){
            console.log(error)
        }
        finally{
            setLoading(false)
        }
    }

    return {
        user, loading, handleLogin, handleRegister
    }

}
