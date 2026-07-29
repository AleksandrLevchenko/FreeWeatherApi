export function adaptWeatherData(data){
    
    const forecast = data.forecast;
    const astronomy = data.astronomy;

    return{
        name:forecast.location.name,
        country:forecast.location.country,
        temp_c:forecast.current.temp_c,
        condition:forecast.current.condition.text, 
         wind:forecast.current.wind_kph,
         humidity:forecast.current.humidity,
         visibility:forecast.current.vis_km,
         lat:forecast.location.lat,
         lon:forecast.location.lon,
         feelsLike:forecast.current.feelslike_c,
         icon:forecast.current.condition.icon,
         time:forecast.location.localtime,
         // ✅ 3-дневный прогноз
        forecastDays: data.forecast.forecast.forecastday,
         //astronomy
         moonPhase: astronomy.astro.moon_phase,
        moonrise: astronomy.astro.moonrise,
        moonset: astronomy.astro.moonset,
        sunrise: astronomy.astro.sunrise,
        sunset: astronomy.astro.sunset
     }
}
