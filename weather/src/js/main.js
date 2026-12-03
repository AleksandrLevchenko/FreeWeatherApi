import {showMap} from './ui/weatherMap.js';
import { mountForecastDays , mountForecastHours, renderHoursForecast, renderWeatherCard, showError } from './ui/weatherCard.js';
import {adaptWeatherData}  from './adapters/weatherAdapters.js'
import { loadWeather } from './services/weatherService.js';
import { initHoursSlider } from './ui/sliders.js';
import { initTabs } from './ui/tablist.js';
import { removeCard } from './ui/weatherCard.js';
import {initBurgerMenu} from './ui/menu.js';
import { saveHistoryItem,initHistoryItem,getHistory } from './utils/History.js';
import { initWelcomeModal } from './ui/welcome-modal.js';


const form = document.querySelector('.search__form')
const input = document.querySelector('.search__form__input')
const weatherContainer = document.querySelector('.weatherContainer')
const forecastContainer = document.querySelector('.forecastCard_rows');
const apiKey="d19d00adc8564416bda224505250908";


initBurgerMenu()
getHistory()
initWelcomeModal()

function renderLayout(weatherData){
    if(!document.querySelector('#map')){  
    weatherContainer.insertAdjacentHTML('afterbegin',` 
        <section class="weather-map-container"> 
        <div id='map'></div>
        </section>
        `);
    } 
    removeCard(weatherContainer)
        weatherContainer.insertAdjacentHTML('beforeend',renderWeatherCard(weatherData))
}



async function updateWeatherCity(city){
        const rawData = await loadWeather(city)
        console.log(rawData)   
        const weatherDataObj =  adaptWeatherData(rawData);
        return weatherDataObj
}
function displayWeather(weatherData){
        renderLayout(weatherData)   
        showMap(weatherData.lat,weatherData.lon);     
        initTabs(weatherData)
        const forecastContainer = document.querySelector('.forecastCard_rows');
        const sliderDay = document.querySelector('.sliderDay__wrapper');
        mountForecastDays(forecastContainer, weatherData.forecastDays);
        mountForecastHours(sliderDay,weatherData.forecastDays);
        initHoursSlider();
}
async function initDefaultWeather() {
    const savedCities = JSON.parse(localStorage.getItem('key') || '[]');

    // Если история пустая — загружаем Санкт-Петербург
    // Если история есть — последний выбранный город
    const initialCity = savedCities[0] || 'Saint Petersburg';

    try {
        const weatherData = await updateWeatherCity(initialCity);

        displayWeather(weatherData);

        // Сохраняем город в историю
        saveHistoryItem(weatherData.name);
    } catch (error) {
        showError(weatherContainer, error.message);
    }
}

initHistoryItem(updateWeatherCity,displayWeather)
form.addEventListener('submit',async function(event){
    event.preventDefault()
    let city = input.value.trim();
    try {
       const weatherData = await updateWeatherCity(city)
        displayWeather(weatherData)
        saveHistoryItem(weatherData.name)
    }
    catch(error){
        showError(weatherContainer,error.message)
    }  
})  
initDefaultWeather()
