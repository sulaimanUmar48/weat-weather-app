import { useEffect, useState } from "react"
import { useAuthStore } from "../../store/useAuthStore"
import { useNavigate } from "react-router-dom"
import { PulseLoader } from "react-spinners"
import { FaCloud, FaX } from "react-icons/fa6"
import DailyForecast from "../../components/DailyForecast"
import { FaBars, FaSearch, FaTint, FaUser } from "react-icons/fa"
import { WiDaySunny, WiStrongWind } from "react-icons/wi"
import { toast } from "react-toastify"
import axios from "axios"
import city from "../../assets/city.list.json"

const Home = () => {

  // Zustand AUTH STORE VALUES
  const {user, loading, initializeAuth, signOut} = useAuthStore()

  // WEATHER data
  const [data, setData] = useState<any>(null)

  // TIME
  const [hour, setHour] = useState(6)
  const [minutes, setMinutes] = useState(28)

  // Modal DISPLAY this.state.
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false)

  // Days of the WEEK
  const [days] = useState<string[]>(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])

  // Protected ROUTES AND IMMEDIATE REROUTING UPON SESSION EXPIRATION

  const navigate = useNavigate();

  // API KEY

  const API_KEY = "c18b36e31d517fa74ac7419289684081"

  useEffect(()=>{
    initializeAuth()
    fetchALLRequiredData()
    console.log(city)
  }, [])

  


  useEffect(() => {
     if(!loading && !user){
      navigate("login-signup", {replace: true})
     }
  }, [user, loading])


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
    return axios.get(`https://api.openweathermap.org/data/2.5/weather?id=2339354&units=metric&appid=${API_KEY}`)
  }


  const fetchALLRequiredData = async () => {
    try{
      const [current] = await Promise.all([fetchCurrentWeather()])
      console.log(current)
      setData(current.data)
    }
    catch(err: any){
      console.log(err.message)
    }
  }
  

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
            <p className="text-2xl text-text-secondary font-semibold text-center">{data?.name}</p>
            <p className="text-text-secondary text-4xl text-center mt-4">{data?.main?.temp} °C</p>
            <figure className="flex justify-center mt-2 ">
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
          <div className="flex-1 bg-white/40 rounded-t-4xl border-white border-1 px-4 relative">
            <div className="mt-10 flex justify-between">
              {days.map( day => <DailyForecast day={day}/> )}
            </div>
            <div className="mt-5 flex justify-between">
              <div className="flex flex-col bg-black/12 p-2 rounded text-text-secondary outline-1 outline-white ">
                <div className="flex items-center">
                  <p className="font-semibold text-sm">Humidity</p>
                  <FaTint size={16} className="text-white"/>  
                </div>
                <span className="font-semibold text-green-600">{data?.main?.humidity}%</span>
              </div>

              <div className="flex flex-col bg-black/12 p-2 rounded text-text-secondary outline-1 outline-white ">
                <div className="flex items-center-safe">
                  <p className="font-semibold text-sm">Wind Speed</p>
                  <WiStrongWind size={20} className="text-white"/>  
                </div>
                <span className="font-semibold text-green-600">{data?.wind?.speed} km/h</span>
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
              <button
              onClick={()=>{handleLogOut()}}
              >
                <FaUser size={24} className="text-text-secondary"/>
              </button>
              <button 
              className="w-20 h-20 bg-white/20 border-1 border-white rounded-full flex justify-center items-center text-3xl active:scale-90 transition duration-300"
              onClick={()=>{setIsModalVisible(true)}}
              >
                <FaSearch className="text-white"/>
              </button>
              <button>
                <FaBars className="text-white" size={24}/>
              </button>
            </div>
          </div>

          {/* Modal container for searching cities*/}
          { isModalVisible && <div className="w-full h-full absolute bg-black/40 flex justify-center items-center">

            {/* MODAL */}
            <div className="w-[320px] h-[280px] bg-white/30 backdrop-blur-lg rounded p-4 fade-in-scale-out opacity-0">
            
              <div className="relative flex items-center gap-4">
                <input 
                type="text" 
                className="w-full border-1 border-white/40 outline-0 rounded-full pl-9 pr-2 py-2 text-sm text-white focus:border-white"
                />
                <FaSearch className="text-white absolute top-1/2 -translate-y-1/2 left-3" size={16}/>
                <button
                onClick={()=>{setIsModalVisible(false)}}
                >
                  <FaX className="text-white" size={16}/>
                </button>
              </div>


            </div>
          
          </div>}
        </div>

        

    </main>
  )
}

export default Home