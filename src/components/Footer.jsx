import WindIcon from "../assets/wind.png";
import HumidityIcon from "../assets/humidity.png";
import VisibilityIcon from "../assets/visibility.png";
import SpeedometerIcon from "../assets/speedometer.png";

import WeatherStats from './WeatherStats';

const Footer = (props) => {
    return (
        <div className="footer flex flex-col gap-2">

            <div className="flex justify-between">
                <WeatherStats
                    icon={HumidityIcon}
                    humidity={props.humidity}
                    unit={'%'}
                    label={'Humidity'}
                />
                <WeatherStats
                    icon={WindIcon}
                    humidity={props.wind_speed}
                    unit={' km/h'}
                    label={'Wind Speed'}
                />
            </div>

            <div className="flex justify-between">
                <WeatherStats
                    icon={VisibilityIcon}
                    humidity={props.visibility}
                    unit={' km'}
                    label={'Visibility'}
                />
                <WeatherStats
                    icon={SpeedometerIcon}
                    humidity={props.pressure}
                    unit={' hPa'}
                    label={'Pressure'}
                />
            </div>
        </div>
    )
}

export default Footer