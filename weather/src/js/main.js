import {showMap} from './ui/weatherMap.js';
import { mountForecastDays , mountForecastHours, renderHoursForecast, renderWeatherCard, showError } from './ui/weatherCard.js';
import {adaptWeatherData}  from './adapters/weatherAdapters.js'
import { initTabs } from './ui/tablist.js';
import { loadWeather } from './services/weatherService.js';

const form = document.querySelector('.search__form')
const input = document.querySelector('.search__form__input')
const weatherContainer = document.querySelector('.weatherContainer')
const forecastContainer = document.querySelector('.forecastCard_rows');
const apiKey="d19d00adc8564416bda224505250908";

function renderLayout(weatherData){
    weatherContainer.innerHTML=` 
        <section class="weather-map-container"> 
        <div id='map'></div>
        </section>
        ${renderWeatherCard(weatherData)}
        `;
}


form.addEventListener('submit',async function(event){
    event.preventDefault()
    let city = input.value.trim();
    try {
         // 1️⃣ Загружаем данные (service слой)
        const rawData = await loadWeather(city)
        console.log(rawData)
        // 2️⃣ Адаптируем под UI (adapter слой)
        const weatherData = adaptWeatherData(rawData);
        // 3️⃣ Рендер базовой структуры
        renderLayout(weatherData)
        // 4️⃣ Инициализируем UI модули
        showMap(weatherData.lat,weatherData.lon),
        initTabs(weatherData)
        //рендер прогноза на 3 дня
        const forecastContainer = document.querySelector('.forecastCard_rows');
        const sliderDay = document.querySelector('.sliderDay__wrapper')
        mountForecastDays(forecastContainer, weatherData.forecastDays);
        mountForecastHours(sliderDay,weatherData.forecastDays)
    }
    catch(error){
        showError(weatherContainer,error.message)
    }  
})  

