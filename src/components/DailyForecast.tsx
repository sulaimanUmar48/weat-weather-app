import type { IconBaseProps } from "react-icons"
import { FaCloudMoon } from "react-icons/fa"

type Props = {
    day: string
    icon: React.ComponentType<IconBaseProps> 
}

const DailyForecast = ({day, icon}: Props) => {
  return (
    <div className="w-fit bg-text-secondary/40 outline-1 outline-white flex flex-col items-center px-1.5 mr-1 rounded-full py-4">
        <p className="text-xs mb-2">{day}</p>
        <figure className="w-8.5 h-8.5 bg-black rounded-full flex justify-center items-center">
            <FaCloudMoon size={20} className="text-white"/>
        </figure>
        <p className="text-xs mb-2 mt-2">20°C</p> 
    </div>
  ) 
}

export default DailyForecast