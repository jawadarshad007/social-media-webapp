import { RouterProvider } from "react-router"
import { routes } from "./routes"
import "./style.scss"
import { AuthProvider } from "./features/auth/auth.context"




function App() {
  
  return (
    <>
    {/* / is ka andr ka data puri react application ko access ho ga */}
    <AuthProvider>  
     <RouterProvider router={routes} />
    </AuthProvider>
    </>
  )
}

export default App
