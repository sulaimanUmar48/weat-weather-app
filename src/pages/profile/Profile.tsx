import { useEffect, useState } from "react"
import { FaArrowLeft, FaCamera, FaEye } from "react-icons/fa"
import { toast } from "react-toastify"
import { auth } from "../../firebase/config"
import { reauthenticateWithCredential, EmailAuthProvider, updatePassword, deleteUser } from "firebase/auth"
import { useAuthStore } from "../../store/useAuthStore"
import { PulseLoader } from "react-spinners"
import { useNavigate } from "react-router-dom"
useAuthStore

const Profile = () => {

    // Password STATE
    const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false)
    const {user, initializeAuth} = useAuthStore()

    // Account creation Date
    const [accountCreationDate, setAccountCreationDate] = useState("")

    // Months
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    // CHANGE Password State VALUES
    const [currentPassword, setCurrentPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")

    const [displayChangePassword, setDisplayChangePassword] = useState(false)

    // Display Delete Account Component
    const [displayDeleteAccount, setDisplayDeleteAccount] = useState(false)
    // Delete Account Password
    const [deleteAccountPassword, setDeleteAccountPassword] = useState("")

    // Loader
    const [isLoading, setIsLoading] = useState(false)



    const navigate = useNavigate()

    // Inititial Component Render
    useEffect(()=>{
        initializeAuth()
        calculateAccountCreationDate()
    },[user])

    // Redirect User if not signed in
    useEffect(()=>{
        if(!user){
            navigate("/login-signup", {replace: true})
        }
    }, [user])


    // Reauthenticate and ChangePassword

    const reauthenticateAndChangePassword = async (currentPassword: string, newPassword: string) => {
        
        if(currentPassword === "" || newPassword === ""){
            toast.error("Password fields Required")
            return;
        }
        setIsLoading(true)
        try{
            const userAuth = auth.currentUser
            if (!userAuth) {
                toast.error("No user is signed in");
                return;
            }
            const credentials = EmailAuthProvider.credential(userAuth?.email || "" , currentPassword)
            console.log(credentials)

            

            await reauthenticateWithCredential(userAuth, credentials)
            
            await updatePassword(userAuth, newPassword);
            toast.success("Password Succesfully Changed")
            setDisplayChangePassword(false)
        }
        catch(err: any){
            toast.error(err.code)
        }
        finally{
            setIsLoading(false)
        }
    }

    // Calculate Account Creation Date

    const calculateAccountCreationDate = () => {
        const date = auth.currentUser?.metadata.creationTime
        const dateCreated = new Date(date || "")
        const month = months[dateCreated.getMonth()]
        const day = dateCreated.getDate()
        const year = dateCreated.getFullYear()
        setAccountCreationDate(`${day} ${month}, ${year}`)
    }

    // Delete User
    const deleteUserAccount = async (password: string) => {
        if(deleteAccountPassword === ""){
            toast.error("Input field value required")
            return
        }
        setIsLoading(true)
        try{
            const userAuth = auth.currentUser;
            if (!userAuth){
                return
            }

            const credentials = EmailAuthProvider.credential(userAuth?.email || "", password)
            await reauthenticateWithCredential(userAuth, credentials)
            await deleteUser(userAuth);
            toast.success("Account Succesfully Deleted")

        }
        catch(err: any){
            toast.error(err.code)
        }
        finally{
            setIsLoading(false)
        }
    }




  return (
    <main className="h-full max-h-full relative overflow-hidden pt-14 px-6">
        <div className="w-12 h-12 bg-white/20 flex justify-center items-center rounded-full border-1 border-white/40 active:bg-white/40 active:border-white active:scale-90 transition duration-200 ease-out"
        onClick={()=>{navigate("/")}}
        >
            <FaArrowLeft className="text-2xl text-white"/>
        </div>
        <div className="flex justify-center relative z-1000">
            <div className="relative w-fit">
                <figure className="w-33 h-33 bg-white/40 rounded-full max-h-33 max-w-33 overflow-hidden outline-6 outline-white/40">
                    <img 
                    src="https://picsum.photos/300/200" 
                    className="w-full h-full object-cover object-center" />
                </figure>
                <div className="p-2.5 bg-white h-fit rounded-full absolute -bottom-2 right-2">
                    <FaCamera/>
                </div>
            </div>

            
        </div>
        {/* User Details */}
        <div className="w-full p-8 bg-white/40 mt-8 rounded outline-1 outline-white text-sm relative z-10000">
            <div className="flex w-full gap-2  flex-col">
                <label className="flex gap-2 items-center">
                    Email:
                    <input 
                    type="text" 
                    value={user?.email || ""}
                    className="w-60 py-1 border-0 outline-0" 
                    readOnly
                    />
                </label>
                <label className="flex gap-2 items-center">
                    createdOn:
                    <input 
                    type="text" 
                    value={accountCreationDate}
                    className="w-60 py-1 border-0 outline-0" 
                    readOnly
                    />
                </label>
            </div>
            <div className="text-xs flex justify-end gap-2 mt-8">
                <button className="px-3 py-2 rounded bg-white/40 outline-1 outline-white active:bg-accent-two active:text-text-secondary active:scale-90 transition duration-200 ease-out "
                onClick={()=>{setDisplayChangePassword(prev => !prev); setDisplayDeleteAccount(false)}}
                >
                    Change Password
                </button>
                <button className="px-3 py-2 rounded bg-white/40 outline-1 outline-white active:bg-accent-two active:text-text-secondary active:scale-90 transition duration-200 ease-out "
                onClick={()=>{setDisplayDeleteAccount(prev => !prev); setDisplayChangePassword(false)}}
                >
                    Delete Account
                </button>
            </div>        
        </div>

        <div className="mt-4 relative z-10">
            <div className={`p-6 w-full rounded bg-white/40 outline-1 outline-white text-xs absolute top-0 ${!displayChangePassword && "pointer-events-none -translate-y-15 opacity-0"} transition duration-300 ease-out`}>
                <label className="flex gap-2 items-center">
                    currentPassword:
                    <input 
                    type="text" 
                    value={currentPassword}
                    className="w-48 py-1 border-0 outline-1 rounded px-2" 
                    onChange={(e)=>{setCurrentPassword(e.target.value)}}
                    />
                </label>
                <label className="flex gap-2 items-center mt-4">
                    newPassword:
                    <input 
                    type="text" 
                    value={newPassword}
                    className="w-48 py-1 border-0 outline-1 rounded px-2 ml-4.5" 
                    onChange={(e)=>{setNewPassword(e.target.value)}}
                    />
                </label>
                <div className="mt-8 flex gap-3 justify-end">
                    <button className="px-3 py-2 rounded bg-white/40 outline-1 outline-white active:bg-accent-two active:text-text-secondary active:scale-90 transition duration-200 ease-out"
                    onClick={()=>{setDisplayChangePassword(false)}}
                    >
                        Close
                    </button>
                    <button className="px-3 py-2 rounded bg-white/40 outline-1 outline-white active:bg-accent-two active:text-text-secondary active:scale-90 transition duration-200 ease-out w-20"
                    onClick={() => {reauthenticateAndChangePassword(currentPassword, newPassword); setNewPassword(""); setCurrentPassword("")}}
                    >
                        {!isLoading ? "Confirm" : <PulseLoader size={5}/>}
                    </button>
                </div>
            </div>

            <div className={`p-6 w-full rounded bg-white/40 outline-1 outline-white text-xs absolute top-0 ${!displayDeleteAccount && "pointer-events-none -translate-y-15 opacity-0"} transition duration-300 ease-out`}>
                <p>Input Account Password to delete Account</p>
                <input 
                type="text" 
                value={deleteAccountPassword}
                className="w-48 py-1 border-0 outline-1 rounded px-2 mt-4" 
                onChange={(e)=>{setDeleteAccountPassword(e.target.value)}}
                />

                <div className="flex gap-2 mt-6">
                    <button className="px-3 py-2 rounded bg-white/40 outline-1 outline-white active:bg-accent-two active:text-text-secondary active:scale-90 transition duration-200 ease-out"
                    onClick={()=>{deleteUserAccount(deleteAccountPassword); setDeleteAccountPassword("")}}
                    >
                        Delete
                    </button>

                    <button className="px-3 py-2 rounded bg-white/40 outline-1 outline-white active:bg-accent-two active:text-text-secondary active:scale-90 transition duration-200 ease-out"
                    onClick={()=>{setDisplayDeleteAccount(false)}}
                    >
                        Back
                    </button>
                </div>
            </div>
        </div>
    </main>
  )
}

export default Profile