import Sun_mist from "../assets/sun_mist.png";
import Wind from "../assets/wind.png";
import Humidity from "../assets/humidity.png";
import Visibility from "../assets/visibility.png";
import Speedometer from "../assets/speedometer.png";

const weather = () => {
    return (
        <div className='flex flex-col justify-between h-11/12 w-3/10 bg-linear-to-b from-blue-500 via-cyan-400 to-green-200 p-8 rounded-3xl'>
            <div className='navbar flex justify-between'>
                <input
                    className=' py-1 px-2 text-2xl bg-blue-400 rounded-lg border-2 outline-none'
                    type="text"
                    placeholder='Enter city name'
                />
                <button className='rounded-lg border-2 hover:bg-cyan-600 y-1 px-2 text-xl active:scale-95'>Search</button>
            </div>
            <div className="main flex flex-col items-center">
                <div className="w-8/10">
                    <img src={Sun_mist} alt="Sun_mist" />
                </div>
                <div className="temperature">
                    <div className="text-center text-3xl font-bold">20.8°C</div>
                    <div className="text-center text-2xl">Bihar Sharif</div>
                </div>
            </div>
            <div className="footer flex flex-col gap-2">
                <div className="flex justify-between">
                    <div className="w-5/11 text-center flex gap-2 px-2 py-3 bg-cyan-200 opacity-90 rounded-2xl">
                        <img className="h-12" src={Humidity} alt="" />
                        <div>
                            <div>36%</div>
                            <div>Humidity</div>
                        </div>
                    </div>
                    <div className="w-5/11 text-center flex gap-2 px-2 py-3 bg-cyan-200 opacity-90 rounded-2xl">
                        <img className="h-12" src={Wind} alt="" />
                        <div>
                            <div>2.84 km/h</div>
                            <div>Wind Speed</div>
                        </div>
                    </div>
                </div>
                <div className="flex justify-between">
                    <div className="w-5/11 text-center flex gap-2 px-2 py-3 bg-cyan-200 opacity-90 rounded-2xl">
                        <img className="h-12" src={Visibility} alt="" />
                        <div>
                            <div>2.84 km</div>
                            <div>Visibility</div>
                        </div>
                    </div>
                    <div className="w-5/11 text-center flex gap-2 px-2 py-3 bg-cyan-200 opacity-90 rounded-2xl">
                        <img className="h-12" src={Speedometer} alt="" />
                        <div>
                            <div>1013 hPa</div>
                            <div>Pressure</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default weather
