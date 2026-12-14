// is pa hm custom hooks create krte hn, jo hamari state layer ko manage krne ma help krta ha

import { useContext } from "react";
import { AuthContext } from "../auth.context";



// custom hook
export function useAuth(){
    const context = useContext(AuthContext)
    return context 
}