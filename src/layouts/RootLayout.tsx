import { Outlet } from "react-router-dom"
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';


const RootLayout = () => {
  return (
    <div className="bg-gradient-to-br from-primary to-secondary h-screen max-h-screen font-poppins text-text-primary">
        <Outlet />
        <ToastContainer position="top-right" autoClose={3000}/>
    </div>
  )
}

export default RootLayout