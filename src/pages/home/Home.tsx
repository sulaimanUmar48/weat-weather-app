import { useEffect, useState } from "react"
import { useAuthStore } from "../../store/useAuthStore"
import { useNavigate } from "react-router-dom"
import { PulseLoader } from "react-spinners"
import { FaHouse } from "react-icons/fa6"
import DailyForecast from "../../components/DailyForecast"
import { FaBars, FaHeart, FaMapMarkerAlt, FaSearch, FaSignOutAlt, FaTint, FaUser } from "react-icons/fa"
import { WiStrongWind } from "react-icons/wi"
import { toast } from "react-toastify"
import axios from "axios"



const Home = () => {

  // Zustand AUTH STORE VALUES
  const {user, loading, initializeAuth, signOut} = useAuthStore()

  // WEATHER data
  const [data, setData] = useState<any>(null)

  // TIME
  // const [hour, setHour] = useState(6)
  // const [minutes, setMinutes] = useState(28)

  // Modal DISPLAY this.state.
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false)

  // Days of the WEEK
  const [days] = useState<string[]>(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])

  // cityName
  const [cityName, setCityName] = useState<string>("")
  const [cityInput, setCityInput] = useState<string>("")

  // location details

  const [longitude, setLongitude] = useState(0)
  const [latitude, setLatitude] = useState(0)


  // Protected ROUTES AND IMMEDIATE REROUTING UPON SESSION EXPIRATION

  const navigate = useNavigate();

  useEffect(() => {
    if(!loading && !user){
    navigate("login-signup", {replace: true})
    }
  }, [user, loading])


  // API KEY

  const API_KEY = "c18b36e31d517fa74ac7419289684081"


  // INITIAL load
  useEffect(()=>{
    initializeAuth()
    fetchCurrentLocation()
  }, [])

  // Display Profile Menu
  const [isProfileMenuActive, setIsProfileMenuActive] = useState<boolean>(false)

  // Display NAVBAR
  const [isNavBarActive, setIsNavBarActive] = useState<boolean>(false)



  // Handle Log Out
  
  const handleLogOut = async () => {
    try{
      signOut()
      toast.success("Succesfully Logged out")
    }
    catch(err: any){
      toast.error(err.message)
    }
  }

  const fetchCurrentWeather = () => {
    return axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`)
  }


  // Fetch all weather related data

  const fetchALLRequiredData = async () => {
    try{
      const [current] = await Promise.all([fetchCurrentWeather()])
      console.log(current)
      setData(current.data)
    }
    catch(err: any){
      if(err.status === 404){
        toast.error(`${cityInput} is not a valid city name`)
      }
    }
  }

  useEffect(()=>{
    if(cityName !== ""){
      fetchALLRequiredData()
    }
  }, [cityName])

  // Fetch Current Location

  const fetchCurrentLocation = async () => {


    try{
      const res = await axios.get(`https://ipapi.co/json/`)
      setCityName(res.data.city)

    }catch(err: any){
      console.log(err)
    }
  } 

  // Fetch Lat and Long 

  // const fetchLatAndLong = () => {
  //   if (navigator.geolocation) {
  //     navigator.geolocation.getCurrentPosition(
  //       (position) => {

  //         setLongitude(position.coords.longitude)
  //         setLatitude(position.coords.longitude)
  //         console.log(position.coords.latitude)
  //       },
  //       (error) => {
  //         console.error("Error getting location:", error);
  //       },
  //       {  
  //         timeout: 30000,            
  //         maximumAge: 0              
  //       }
  //     );
  //   } else {
  //     alert("Geolocation is not supported by this browser.");
  //   }
  // }



  if(loading){
    return(
      <main className="h-full max-h-full bg-white flex justify-center items-center">
        <PulseLoader size={40} color="#FFFFFF"/>
      </main>
    )
  }

  return (
    <main className="h-full max-h-full relative overflow-hidden">

        {/* Spinning Background */}
        <div className="bg-gradient-to-tl from-primary to-secondary h-[1000px] w-[2000px] absolute animate-spin left-1/2 top-1/2 -translate-1/2 speed [animation-duration:2s]">
        </div>

        {/* Temp and City Info display */}
        <div className="h-full max-h-full flex flex-col relative z-10"> 
          <div className="pt-18 pb-10">
            <p className="text-2xl text-text-secondary font-semibold text-center">{data?.name || "----"}</p>
            <p className="text-text-secondary text-4xl text-center mt-4">{data?.main?.temp || "00.00"} °C</p>
            <figure className="flex justify-center mt-2 h-40">
              <img 
              src={`https://openweathermap.org/img/wn/${data?.weather?.[0].icon}@4x.png`} 
              className="w-40"
              />
            </figure>
            {/* <p className="text-center text-xl mt-4 text-text-secondary ">
              {hour} : {minutes} am
            </p> */}
          </div>

          {/* Daily forecast */}
          <div className="flex-1 bg-white/40 rounded-t-4xl border-white border-1 px-4 relative md:flex md:items-center md:justify-center gap-16">
            <div className="mt-10 flex gap-[2px] justify-center">
              {days.map( day => <DailyForecast key={day} day={day}/> )}
            </div>
            <div className="mt-5 flex justify-between">
              <div className="flex flex-col bg-black/12 p-2 rounded text-text-secondary outline-1 outline-white ">
                <div className="flex items-center">
                  <p className="font-semibold text-sm">Humidity</p>
                  <FaTint size={16} className="text-white"/>  
                </div>
                <span className="font-semibold text-green-600">{data?.main?.humidity || 0}%</span>
              </div>

              <div className="flex flex-col bg-black/12 p-2 rounded text-text-secondary outline-1 outline-white ">
                <div className="flex items-center-safe">
                  <p className="font-semibold text-sm">Wind Speed</p>
                  <WiStrongWind size={20} className="text-white"/>  
                </div>
                <span className="font-semibold text-green-600">{data?.wind?.speed || 0} km/h</span>
              </div>

              {/* <div className="flex flex-col bg-black/12 p-2 rounded text-text-secondary outline-1 outline-white ">
                <div className="flex items-center-safe">
                  <p className="font-semibold text-sm">UV Index</p>
                  <WiDaySunny size={20} className="text-white"/>  
                </div>
                <span className="font-semibold text-green-600">6</span>
              </div> */}
            </div>

            <div className="flex justify-between mt-10 px-6">
              <div className="relative flex items-center">
                <button
                className=" p-3 rounded-full active:bg-white/30 active:outline-1 outline-white transition duration-200 ease-out"
                // onClick={()=>{handleLogOut()}}
                onClick={()=>{setIsProfileMenuActive(prev => !prev); setIsModalVisible(false); setIsNavBarActive(false)}}
                >
                  <FaUser size={24} className="text-text-secondary"/>
                </button>

                {/* PROFILE MENU */}
                <div className={`absolute -top-20 left-10 bg-white/40 backdrop-blur-2xl border-1 border-white w-30 h-24 rounded flex justify-center items-center flex-col gap-1 ${!isProfileMenuActive && "pointer-events-none translate-y-15 opacity-0"} transition duration-300 ease-out`}>
                  <button className=" py-2 w-[90%] rounded active:text-text-secondary active:bg-black/40 flex items-center justify-center gap-2 transition ease-out duration-200 active:scale-95"
                  onClick={()=>{setIsProfileMenuActive(false); navigate("profile")}}
                  >
                    <FaUser/>
                    Profile
                  </button>
                  <button className=" py-2 w-[90%] rounded active:text-text-secondary active:bg-black/40 flex items-center justify-center gap-2 transition ease-out duration-200 active:scale-95"
                  onClick={()=>{handleLogOut()}}
                  >
                    <FaSignOutAlt />
                    Logout
                  </button>
                </div>
              </div>
              
              <div className="relative">
                <button 
                className="w-20 h-20 bg-white/20 border-1 border-white rounded-full flex justify-center items-center text-3xl active:scale-90 transition duration-300"
                onClick={()=>{setIsModalVisible(prev => !prev); setIsNavBarActive(false); setIsProfileMenuActive(false)}}
                >
                  <FaSearch className="text-white"/>
                  
                </button>

                  {/* SEARCH MODAL */}
                 
                  <div className={`absolute flex items-center gap-3 bg-white/30  py-4 px-5 backdrop-blur-2xl rounded bottom-[150%] left-1/2 -translate-x-1/2 border-white border-1 ${!isModalVisible && "pointer-events-none translate-y-10 opacity-0"} transition ease-out duration-300`}>
                      <input 
                      type="text" 
                      className="w-64 border-1 border-white outline-0 rounded-full pl-9 pr-2 py-2 text-sm text-white focus:border-white"
                      value={cityInput}
                      onChange={ e => {setCityInput(e.target.value)} }
                      />

                      {/* CURRENT LOCATION SELECTOR */}
                      <button
                      onClick={()=>{fetchCurrentLocation()}}
                      >
                        <FaMapMarkerAlt className="text-xl"/>
                      </button>
                      <button 
                      className="text-xs bg-white p-2 py-2.5 rounded active:scale-95"
                      onClick={()=>{setCityName(cityInput); setIsModalVisible(prev => !prev); setCityInput("")}}
                      >
                        Search
                      </button>
                      <FaSearch className="text-white absolute top-1/2 -translate-y-1/2 left-8" size={16}/>
                      
                  </div>
                
              </div>

              <div className="relative flex justify-center items-center">
                <button className=" h-fit p-3 rounded-full active:bg-white/30 active:outline-1 outline-white transition duration-200 ease-out"
                onClick={()=>{setIsNavBarActive(prev => !prev); setIsProfileMenuActive(false); setIsModalVisible(false)}}
                >
                  <FaBars className="text-white" size={24}/>
                </button>

                {/* NAVBAR */}
                <div className={`absolute -top-20 right-10 bg-white/40 backdrop-blur-2xl border-1 border-white w-30 h-24 rounded flex justify-center items-center flex-col gap-1 ${!isNavBarActive && "pointer-events-none translate-y-15 opacity-0"} transition duration-300 ease-out`}>
                  <button className=" py-2 w-[90%] rounded active:text-text-secondary active:bg-black/40 flex items-center justify-center gap-2 transition ease-out duration-200 active:scale-95"
                  onClick={()=>{setIsNavBarActive(false); navigate("/")}}
                  >
                    <FaHouse/>
                    Home
                  </button>
                  <button className=" py-2 w-[90%] rounded active:text-text-secondary active:bg-black/40 flex items-center justify-center gap-2 transition ease-out duration-200 active:scale-95"
                  onClick={()=>{setIsNavBarActive(false); navigate("favourite-cities")}}
                  >
                    <FaHeart />
                    Fav City
                  </button>
                </div>
                
              </div>
            </div>
          </div>
        </div>

        

    </main>
  )
}

export default Home