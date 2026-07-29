const apiKey="d19d00adc8564416bda224505250908"

// Request URL
// Request to WeatherAPI.com API consists of base url and API method. 
//You can make both HTTP or HTTPS request to our API.
//https://www.weatherapi.com/docs/# base url

// http://api.weatherapi.com/v1
// export async function getWeather(city){
//     let url = `http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}`
//     const responce = await fetch(url);
//     return responce.json()
// }

const BASE_URL = 'https://api.weatherapi.com/v1';

export async function getWeather(method,params){
    const query = new URLSearchParams({
        key:apiKey,
        ...params
    })

const url =`${BASE_URL}/${method}.json?${query}`
const res = await fetch(url)
    if(!res.ok){
        throw new Error(`Weather API error: ${res.status}`)
    }
return res.json()
}
