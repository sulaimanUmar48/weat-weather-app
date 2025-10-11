import { FaCamera, FaUser } from "react-icons/fa"
import { useAuthStore } from "../../store/useAuthStore"
import { useEffect, useState } from "react"
// import { setDoc, doc } from "firebase/firestore"
// import { storage, usersCollection } from "../../firebase/config"
// import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
// import { getDownloadURL, ref, uploadBytes } from "firebase/storage"


const ProfileSignup = () => {

    const { user, loading, initializeAuth } = useAuthStore()
    
    // const [userName, setUserName] = useState("")

    const [image, setImage] = useState<File | null>(null)
    const [profileImgUrl, setProfileImgUrl] = useState("")
    
    
    const navigate = useNavigate()
    // const imageRef = ref(storage, `images/profile_images/${user?.uid}`)

    useEffect(()=>{
        initializeAuth()

    }, [])

    useEffect(()=>{
        if(!loading && !user){
            navigate("/login-signup", {replace: true})
        }


        // if(user?.uid && !loading){
        //     getDownloadURL(imageRef).then((response) => {
        //     console.log("Profile image URL:", response)
        //     }).catch((err: any)=>{
        //         console.log(err)
        //     })
            
        // }

        console.log(user)

    },[user, loading])



    useEffect(()=>{
        console.log(image)
        uploadProfilePicture()
    }, [image])

    // const updateUsername = async () => {
    //     try{
    //         await setDoc(doc(usersCollection, `${user?.uid}`), {
    //             username: "",
    //             profileImgURL: "",
    //             userID: user?.uid,
    //             email: user?.email
    //         })
    //     }
    //     catch(err: any){
    //         toast.error(err.code)
    //     }
    // }

    const uploadProfilePicture = async () => {
        if(image){
            setProfileImgUrl(URL.createObjectURL(image))
        }
    }

  return (
    <main className="h-[100dvh] max-h-full relative overflow-hidden pt-14 px-6 flex justify-center items-center">
        <div className="flex justify-center items-center flex-col gap-14 -translate-y-10">
            <div className="relative w-fit">
                <figure className="w-40 h-40 bg-white/40 rounded-full relative overflow-hidden outline-2 outline-white/40">
                    <img 
                    src={image === null ? "https://picsum.photos/300/200" : profileImgUrl} 
                    className="w-full h-full object-cover object-center"
                    alt="User Profile Image"/>
                </figure>

                <div className="w-fit absolute -bottom-2 right-4">
                    <button className="bg-white/60 h-10 w-10 rounded-full flex justify-center items-center hover:bg-black/20 cursor-pointer">
                        <FaCamera className="text-xl "/>
                    </button>
                    <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => {setImage(e.target.files?.[0] ?? null)}}
                    className="outline-black outline-2 absolute rounded-full h-9 w-9 top-0 left-0 opacity-0"
                    />
                </div>
            </div>
            <div>
                <label className="flex flex-col gap-4 w-[260px] relative">
                    username
                    <input type="text" className="w-full outline-white outline-1 text-xs p-2 rounded pl-7" />
                    <FaUser className="w-3 text-white/70 bottom-2 absolute left-2"/>
                </label>
            </div>
            <div className="flex justify-center items-center">
                <button
                className="px-4 py-2 rounded bg-white/40 active:scale-95 transition ease-out duration-200 active:outline-1 outline-white"
                onClick={()=>{navigate("/")}}
                >
                    next
                </button>
            </div>
            
        </div>
    </main>
  )
}

export default ProfileSignup