const WeatherStats = (props) => {
    return (
        <div className="w-5/11 flex gap-1 justify-center items-center px-1 py-3 bg-cyan-200 rounded-2xl">
            <img className="h-8" src={props.icon} alt="" />
            <div>
                <div className='text-center'>{props.humidity}{props.unit}</div>
                <div className='text-center'>{props.label}</div>
            </div>
        </div>
    )
}

export default WeatherStats
