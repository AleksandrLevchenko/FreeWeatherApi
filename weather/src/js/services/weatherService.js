// Бизнес-логика.

// Именно тут решается:

// какие методы API вызвать
// параллельно или нет
// что объединять
// какие данные вернуть

import  { getWeather } from "../api/weatherApi.js";

export async function loadWeather(city){
    const today = new Date().toISOString().split('T')[0]
    
    const [forecastData,astronomyData] = await Promise.all([
        getWeather('forecast',{q:city,days:3}),
        getWeather('astronomy',{q:city,dt:today})
    ])

    return{
        forecast:forecastData,
        astronomy:astronomyData.astronomy
    }
}

// UI не знает про forecast / astronomy.
// UI знает только: loadWeather