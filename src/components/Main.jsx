import Sun_clear from "../assets/sun_clear.png";
import Cloudy from "../assets/cloudy.png";
import Sun_rain from "../assets/sun_rain.png";
import Sun_mist from "../assets/sun_mist.png";
import Sun_drizzle from "../assets/sun_drizzle.png";
import Sun_foggy from "../assets/sun_foggy.png";
import Haze from "../assets/haze.png";

const weatherImages = {
    Clear: Sun_clear,
    Clouds: Cloudy,
    Rain: Sun_rain,
    Mist: Sun_mist,
    Drizzle: Sun_drizzle,
    Fog: Sun_foggy,
    Haze: Haze
};

const Main = (props) => {

   let image = weatherImages[props.description] || Cloudy;    

    return (
        <div className="main flex flex-col gap-2 justify-center h-8/10 items-center">
            <div>
                <img className='min-w-70 w-90' src={image} alt={props.description} />
            </div>

            <div className="temperature">
                <div className="text-center text-3xl font-bold">
                    {props.temperature}°C
                </div>
                <div className="text-center text-4xl font-bold">
                    {props.city}
                </div>
            </div>

        </div>
    )
}

export default Main