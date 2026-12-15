// yahn pa hm state ko manage krte hn,
import { createContext, useState } from "react";


export const AuthContext = createContext()

export function AuthProvider({children}){

    const [user, setUser] = useState(null) // start ma user logginIn nai hota
    const [loading, setLoading] = useState(false) 

   
    return(
        <AuthContext.Provider value={{user, setUser, loading, setLoading}}>
        {children}
        </AuthContext.Provider>
    )
   
}




