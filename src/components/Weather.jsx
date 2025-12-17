import Navbar from "./Navbar";
import Main from "./Main";

import { useEffect, useState } from "react";
import Footer from "./Footer";

const Weather = () => {
    const apiKey = import.meta.env.VITE_API_KEY;

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [weather, setWeather] = useState(null);
    const [city, setCity] = useState("");
    const [searchCity, setSearchCity] = useState("patna");

    useEffect(() => {
        if (searchCity) {
            fetchWeather();
        }
    }, [searchCity]);
    
    async function fetchWeather() {
        try {
            setLoading(true)
            setError("");

            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${apiKey}`
            );

            if (!res.ok) {
                throw new Error("City not found");
            }
            const data = await res.json();
            setWeather(data);

        } catch (error) {
            setError("City not found")
            setWeather(null)
        } finally {
            setLoading(false)
        }
    }

    function handleSearch() {
        if (city.trim() === "") return
        setSearchCity(city);
        setCity("");
    }

    return (
        <div className='flex flex-col h-screen w-10/10 lg:w-5/10 bg-linear-to-b from-pink-500 via-cyan-400 to-green-200 p-6 rounded-3xl'>

            <Navbar
                city={city}
                setCity={setCity}
                onSearch={handleSearch}
            />
            {loading && <div className="flex h-full justify-center items-center"><p className="text-3xl">Loading...</p></div>}

            {error && (
                <p className="flex h-full justify-center items-center text-red-600 text-3xl font-semibold">
                    {error}
                </p>
            )}
            {!loading && !error && weather && (
                <div className="w-10/10 h-full flex flex-col justify-between">
                    <Main
                        temperature={(weather.main.temp - 273.15).toFixed(2)}
                        city={weather.name}
                        description={weather.weather[0].main}
                    />

                    <Footer
                        humidity={weather.main.humidity}
                        wind_speed={weather.wind.speed}
                        visibility={weather.visibility / 1000}
                        pressure={weather.main.pressure}
                    />
                </div>
            )}
        </div>
    );
};

export default Weather;
