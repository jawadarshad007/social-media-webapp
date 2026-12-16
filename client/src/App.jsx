import { RouterProvider } from "react-router"
import { routes } from "./routes"
import "./features/shared/global.scss"
import { AuthProvider } from "./features/auth/auth.context"
import { PostContextProvider } from "./features/posts/post.context"



function App() {
  
  return (
    <>
    {/* / is ka andr ka data puri react application ko access ho ga */}
    <AuthProvider>  
        <PostContextProvider>
          <RouterProvider router={routes} />
        </PostContextProvider>
    </AuthProvider>
    </>
  )
}

export default App
