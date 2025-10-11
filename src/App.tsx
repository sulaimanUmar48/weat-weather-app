import { createBrowserRouter, createRoutesFromElements, Route, Router, RouterProvider } from "react-router-dom"
import RootLayout from "./layouts/RootLayout"
import LoginSignUp from "./pages/LoginSignUp"
import Home from "./pages/home/Home"
import Profile from "./pages/profile/Profile"
import FavCity from "./pages/favourite_cities/FavCity"
import ProfileSignup from "./pages/profile-signup/ProfileSignup"

const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout/>}>
          <Route path="login-signup" element={<LoginSignUp/>} />
          <Route path="profile-signup" element={<ProfileSignup />}/>
          <Route index element={<Home/>}/>
          <Route path="profile" element={<Profile />} />
          <Route path="favourite-cities" element={<FavCity/>}/>
      </Route>
    )
  )

  return (
    <RouterProvider router={router}/>
  )
}

export default App