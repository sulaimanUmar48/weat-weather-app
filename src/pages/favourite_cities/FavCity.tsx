import { FaArrowLeft, FaTint } from "react-icons/fa"
import { WiStrongWind } from "react-icons/wi"
import { useNavigate } from "react-router-dom"

const FavCity = () => {

    const navigate = useNavigate()


  return (
    <main className="h-full max-h-full relative overflow-hidden p-4"> 
        <div className="flex gap-3">
            <button className="w-14 h-12 bg-white/20 flex justify-center items-center rounded-full border-1 border-white/40 active:bg-white/40 active:border-white active:scale-90 transition duration-200 ease-out"
            onClick={()=>{navigate("/")}}
            >
                <FaArrowLeft className="text-2xl text-white"/>
            </button>
            <input 
            type="text"
            className="outline-white outline-1 rounded px-5 w-full" 
            />
        </div>

        {/* Cards container */}
        <div className="mt-4">
            <div className="w-full h-26 bg-white/30 outline-white outline-1 rounded p-2 flex flex-col justify-center">
                <p className="text-white font-semibold text-xl">
                    Ibadan
                </p>
                <div className="flex gap-6">
                    <div className="flex items-center">
                        <p
                        className="text-sm w-fit px-2 py-1 bg-white/20 rounded font-bold text-black"
                        >
                            20 °C
                        </p>
                        <figure className=" w-fit">
                            <img src={`https://openweathermap.org/img/wn/02n@4x.png`} className="w-10" />
                        </figure>
                    </div>

                    <div className="flex items-center gap-2">
                        <p
                        className="text-sm w-fit px-2 py-1 bg-white/20 rounded font-bold text-black"
                        >
                            20%
                        </p>
                        <div>
                            <FaTint />
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <p
                        className="text-sm w-fit px-2 py-1 bg-white/20 rounded font-bold text-black"
                        >
                            6.3km/h
                        </p>
                        <div>
                            <WiStrongWind className="text-2xl" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
  )
}

export default FavCity