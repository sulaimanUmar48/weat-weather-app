import { useState } from "react"
import { FaCloud, FaEnvelope, FaEye, FaEyeSlash, FaLock, FaUser } from "react-icons/fa"
import { useAuthStore } from "../store/useAuthStore";
import { PulseLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const LoginSignUp = () => {

  // MOSTLY FOR LOGIN
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("")

  // REST NEEDED FOR signup
  const [username, setUsername] = useState<string>("")
  const [confirmPassword, setConfirmPassword] = useState<string>("")


  // PASSWORD VISIBILITY
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false)

  // Current FORM STATE {SIGNUP / LOGIN}
  const [formState, setFormState] = useState<"signup" | "login">("login") 

  // Zustand useAuthStore STATES
  const {signUp, logIn} = useAuthStore()

  // Loading STATE TO TIME SIGNUP/LOGIN PROMISE
  const [loading, setLoading] = useState<boolean>(false)

  // PROTECTED ROUTE RE-ROUTING
  const navigate = useNavigate()


  // Function for Log In details submission
  const onLoginSubmit = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    console.log(email, password, username)
    if(formState ==="signup"){
      const passwordCorrectlyInputed = checkPasswordAccuracy()
      if(!passwordCorrectlyInputed){
        setLoading(false)
        return
      }
    }

    console.log("Still working")

    // Depending on current form STATE {LOGIN || SIGNUP}, function will either sign user in or log them in
    try{
      if(formState === "login"){
        await logIn(email, password)
      }
      else if(formState === "signup"){
        await signUp(email, password)
      }

      toast.success("Successfully Signed In")

      if(formState === "login"){
        navigate("/", {replace: true})
      }
      else if(formState === "signup"){
        navigate("/profile-signup", {replace: true})
      }

      setLoading(false)
    }
    catch(err: any){
      toast.error(err.message)
      setLoading(false)
    }
  }

  // Function to check if password are the same

  const checkPasswordAccuracy = () :boolean => {
    if(password !== confirmPassword){
      alert("passwords are not the same")
      return false
    }
    else{
      return true
    }
  }


  return (
    <main className="grid place-content-center h-full ">
      
        <div className="w-[300px] px-5 py-6 bg-accent-one/20 rounded-[10px] border-accent-one border-1"> 
          <h1 className="font-bold text-center text-[14px] uppercase">
            Weat Weather App
          </h1>
          <figure className="bg-black/10 w-15 h-15 rounded-full mx-auto mt-3 border-[1px] border-accent-one flex justify-center items-center"> 
            <FaCloud size={40} className="text-accent-one"/>
          </figure>
          <p className="font-semibold text-center mt-3">
            {formState === "signup" ? "Sign Up" : "login"}
          </p>

          {/* FORM FOR LOGIN AND SIGN UP */}

          <form
          className=" h-fit flex flex-col mt-6"
          onSubmit={onLoginSubmit}
          >

            {/* EMAIL */}
            <label className="mb-3">
              <p className="text-xs mb-2">
                email
              </p>
              <div className="relative">
                <input 
                type="email"
                className="w-full text-text-primary outline-0 text-sm p-2 pl-7 rounded bg-accent-two/5 outline-accent-one focus:outline-1"
                value={email}
                onChange={ e => {setEmail(e.target.value)}}
                required
                />
                <FaEnvelope size={12} className="absolute top-1/2 -translate-y-1/2 left-2 text-text-secondary"/>
              </div>
            </label>

            {/* Username */}
            {formState === "signup" && <label className="mb-3">
              <p className="text-xs mb-2">
                username
              </p>
              <div className="relative">
                <input 
                type="text"
                className="w-full text-text-primary outline-0 text-sm p-2 pl-7 rounded bg-accent-two/5 outline-accent-one focus:outline-1"
                value={username}
                onChange={ e => {setUsername(e.target.value)}}
                required
                />
                <FaUser size={12} className="absolute top-1/2 -translate-y-1/2 left-2 text-text-secondary"/>
              </div>
            </label>}

            {/* PASSWORD */}
            <label className="mb-3">
              <p className="text-xs mb-2">
                password
              </p>
              <div className="relative">
                <input 
                type={isPasswordVisible ? "text" : "password"}
                className="w-full text-text-primary outline-0 text-sm p-2 pl-7 rounded bg-accent-two/5 outline-accent-one focus:outline-1"
                value={password}
                onChange={ e => {setPassword(e.target.value)}}
                required
                />
                <FaLock size={12} className="absolute top-1/2 -translate-y-1/2 left-2 text-text-secondary"/>

                <button 
                className="absolute top-1/2 -translate-y-1/2 right-2"
                onClick={ () => {setIsPasswordVisible(prev => !prev)}}
                type="button"
                >
                  {isPasswordVisible ? <FaEye size={14}/> : <FaEyeSlash size={14}/>}
                </button>
              </div>
            </label>
            
            {/* CONFIRM PASSWORD */}
            {formState === "signup" && <label className="mb-3">
              <p className="text-xs mb-2">
                confirm password
              </p>
              <div className="relative">
                <input 
                type={isPasswordVisible ? "text" : "password"}
                className="w-full text-text-primary outline-0 text-sm p-2 pl-7 rounded bg-accent-two/5 outline-accent-one focus:outline-1"
                value={confirmPassword}
                onChange={ e => {setConfirmPassword(e.target.value)}}
                required
                />
                <FaLock size={12} className="absolute top-1/2 -translate-y-1/2 left-2 text-text-secondary"/>

                <button 
                className="absolute top-1/2 -translate-y-1/2 right-2"
                onClick={ () => {setIsPasswordVisible(prev => !prev)}}
                type="button"
                >
                  {isPasswordVisible ? <FaEye size={14}/> : <FaEyeSlash size={14}/>}
                </button>
              </div>
            </label>}
            <div className="flex flex-col items-end px-2 mt-2">
              <button 
              className=" w-fit"
              type="button"
              >
                <span className="text-[11px] active:underline active:text-red-50 hover:underline">Forgot Passsword?</span>  
              </button>
              { formState === "signup" ? 
              <button 
              className="w-fit"
              type="button"
              onClick={()=>{setFormState("login")}}
              >
                <span className="text-[11px] active:underline active:text-red-500 hover:underline">
                  Have an account? Log in
                </span>
              </button> : 
              <button 
              className="w-fit"
              type="button"
              onClick={()=>{setFormState("signup")}}
              >
                <span className="text-[11px] active:underline active:text-red-500 hover:underline">
                  Don't have an account? Create account
                </span>
              </button>
              }
            </div>
            <button className="bg-secondary w-full mt-4 py-4 rounded font-semibold active:scale-95 outline-1 outline-white/50 text-xs">
              { loading === false ?
              (formState === "signup" ? "Create Account" : "Log In" ) :
              <PulseLoader size={10} color="#fff"/>
              }
            </button>
          </form>
          
        </div>
    </main>
  )
}

export default LoginSignUp