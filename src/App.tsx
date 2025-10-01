import { createBrowserRouter, createRoutesFromElements, Route, Router, RouterProvider } from "react-router-dom"
import RootLayout from "./layouts/RootLayout"
import LoginSignUp from "./pages/LoginSignUp"
import Home from "./pages/home/Home"

const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout/>}>
          <Route path="login-signup" element={<LoginSignUp/>} />
          <Route index element={<Home/>}/>
      </Route>
    )
  )

  return (
    <RouterProvider router={router}/>
  )
}

export default App