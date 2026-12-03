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
let res;
try{
    res= await fetch(url)
}
catch(networkError){
    // Сюда попадаем, когда fetch вообще не смог связаться с сервером:
        // нет интернета, обрыв соединения, ERR_SOCKET_NOT_CONNECTED и т.п.
        throw new Error('Проверьте подключение к интернету');
}
    if(!res.ok){
        // Сюда попадаем, когда сервер ОТВЕТИЛ, но с кодом ошибки:
        // например, 400 (город не найден), 401 (неверный ключ), 500 (ошибка сервера)
        throw new Error(`Weather API error: ${res.status}`)
    }
return res.json()
}
