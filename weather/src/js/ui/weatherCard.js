//рендер главной карточки
export function renderWeatherCard({name,country,temp_c,condition,wind,visibility,humidity,lat,lon,feelsLike,icon,time}){
    return   `
    <section class="weather">
    <div class="weather__main-block">
        <img src="${icon}" alt="" class="weather__main-block__image">
        <p class="weather__main-block__city">${name}</p>
        <p class="weather__main-block__temperature">${temp_c}</p>
    </div>
    <div class="weather__info">
        <div>
        <p>time ${time}</p>
        <p>Feels like ${feelsLike}</p>
        <p>yesterday in this time ${feelsLike}</p>
        </div>
        <div class="weather__info__block">
            <img src="./weather/src/images/weather-wind-svgrepo-com.svg" class="weather__info__image" alt="">         
            <p class="temperature">${wind}<span>м/с</span></p>
        </div>
        <div class="weather__info__block">
            <img src="./weather/src/images/visibility-svgrepo-com.svg"  class="weather__info__image" alt="">         
            <p class="">${visibility}<span>м</span></p>
        </div>
        <div class="weather__info__block">
            <img src="./weather/src/images/weather-drop-rain-svgrepo-com.svg"  class="weather__info__image" alt="">
            <p>${humidity}%</p>
        </div>
    </div>
    </section>` 
}
//удаление карточки и показ ошибки
export function removeCard(container){
    const prevCard = document.querySelector('.weather')
    const prevMap= document.querySelector('.map')
            if(prevCard){
                container.innerHTML=''
            }
}

export function showError(container,message){
    console.log('error ',message)
    const html = `
    <section class="weather">
       <div class="weather__main-block">  
       <p class="weather__main-block__city">${message}</p>
       </div>
   </section> `
   container.insertAdjacentHTML("afterbegin",html)
}

//forecast-прогноз
 export function renderGeneralForecast({icon}){
    return`
     <div class="weather__title">
         <img src="${icon}" class="weatherWeek__img" alt="weatherWeek__img">
         <h2>On this Week</h2>
     </div>
     <div class="weather__title__text">
     <p>Общий Осадки и т д</p>
     </div>`
}
export function renderGardenForecast({icon,wind,visibility,humidity}){
    return `   
        <div class="weather__title">
            <img src="${icon}" class="weatherWeek__img" alt="weatherWeek__img">
            <h2>On this Week</h2>
        </div>
        <div class="weather__title__text">
            <p>Сад и огород</p>
        </div>
   
   <div class="weather__icons slide">
        <div class="weather__info__block">
       <img src="./weather/src/images/weather-wind-svgrepo-com.svg" class="weather__info__image" alt="">         
       <p class="temperature">${wind}<span>м/с</span></p>
       </div>
       <div class="weather__info__block">
           <img src="./weather/src/images/visibility-svgrepo-com.svg"  class="weather__info__image" alt="">         
           <p class="">${visibility}<span>м</span></p>
       </div>
       <div class="weather__info__block">
           <img src="./weather/src/images/weather-drop-rain-svgrepo-com.svg"  class="weather__info__image" alt="">
           <p>${humidity}%</p>
       </div>
   </div>
  `
}
export function renderRoadsForecast({icon}){
    return `
    <img src="${icon}" class="weatherWeek__img" alt="weatherWeek__img">
    <h2>renderRoadsForecast</h2>
    <h2>On this Week</h2>
    <div class="weatherWeek__text">
    <p>Осадки</p>
    </div>`
}
export function renderWaterForecast({icon}){
    return `
    <img src="${icon}" class="weatherWeek__img" alt="weatherWeek__img">
    <h2>renderWaterForecast</h2>
    <h2>On this Week</h2>

    <div class="weatherWeek__text">
    <p>Осадки</p>
    </div>   
`
}
export function renderFishingForecast({icon}){
    return `<img src="${icon}" class="weatherWeek__img" alt="weatherWeek__img">
    <h2>renderFishingForecast</h2>
    <h2>On this Week</h2>

    <div class="weatherWeek__text">
    <p>Осадки</p>
    </div>
    
`
}

export function renderSeazonsSport({icon}){
    return `
    <img src="${icon}" class="weatherWeek__img" alt="weatherWeek__img">
    <h2>renderSeazonsSport</h2>
    <h2>On this Week</h2>

    <div class="weatherWeek__text">
    <p>Осадки</p>
    </div>
`
}

export function renderPolenForecast({icon,feelsLike}){
    return `
    <img src="${icon}" class="weatherWeek__img" alt="weatherWeek__img">
    <h2>renderPolenForecast</h2>
    <h2>On this Week</h2>

    <div class="weatherWeek__text">
    <p>${feelsLike}</p>
    </div>
`
}

export function renderHoursForecast(forecastDays){
    // let a=forecastDays[0].hour[0].condition.icon
    // let b =forecastDays[0].hour[0].temp_c
    // let c= forecastDays[0].hour.time
    // const hours = forecastDays[0].hour[0];
    // console.log(a)
    // console.log(b)
    // console.log(c)
    const hours = forecastDays[0]?.hour ?? [];
    let nowHour = new Date().getHours();

      return `
      <div class="sliderDay__buttons">
      <button class="slider-btn--prev"><img src="./line.svg" alt=""></button>
      <button class="slider-btn--next"><img src="./line.svg" alt=""></button>
      </div>
      <ul class="forecast-hours">
       ${hours.map((hour,index)=> `
      
       <li class="forecast-hours__item
       ${index === nowHour ? 'forecast-hours__item--active' : ''}">
            <p class="forecast-hours__time">
                    ${hour.time.split(' ')[1]}
            </p>
            <img 
                class="forecast-hours__icon"
                src="${hour.condition?.icon ?? ''}" 
                alt="${hour.condition?.text ?? ''}"
            />
            <p class="forecast-hours__temp">
                ${hour.temp_c ?? '--'}°
            </p>
       </li> 
      `).join('')}
      </ul>
      `;
    }
      

export function renderForecastDays(forecastDays){
    if (!forecastDays || !Array.isArray(forecastDays)) {
        console.error('forecastDays invalid:', forecastDays);
        return '<p>Нет данных прогноза</p>';
    }
    function getDayLabel(index) {
        if (index === 0) return 'Сегодня';
        if (index === 1) return 'Завтра';
        if (index === 2) return 'Послезавтра';
        return '';
    }
    const times = [
        { label: 'Ночью', index: 3 },
        { label: 'Утром', index: 9 },
        { label: 'Днём', index: 13 },
        { label: 'Вечером', index: 19 }
    ];

    return forecastDays.map((day,index) =>`
        <div class="forecast-day">
            <h1>
            ${getDayLabel(index)}
            </h1>
            ${times.map(t => {
                const hour = day.hour?.[t.index];
                if (!hour) {
                    return `
                        <div class="forecast-day__item">
                            <p>${t.label}</p>
                            <p>Нет данных</p>
                        </div>
                    `;
                }

                return `          
                    <div class="forecast-day__item">
                        <p class="forecast-day__time">${t.label}</p>
                        <p class="forecast-day__temp">${hour.temp_c ?? '--'}°</p>
                        <img src="${hour.condition?.icon ?? ''}" />
                        <p class="forecast-day__weather">${hour.condition?.text ?? '—'}</p>

                    </div>
                `;
            }).join('')}

        </div>
    `).join('');
    
}
export function mountForecastDays(container, forecastDays){
    container.innerHTML = renderForecastDays(forecastDays);
}
export function mountForecastHours(container, forecastDays){
    container.innerHTML = renderHoursForecast(forecastDays);
}
export function renderForecastHours(...forecastDay){
    //передать массив форекас с данными на 3 дня
    for(let i=0;i<forecastDay.length;i++){
        return ` 
        <div class="slider">
            <p>${forecast.forecastDay.hour[i]}</p>
            <img src="${forecast.forecastDay.condition.icon}" alt="">
            <p>${forecastDay.day.maxtemp_c}</p>     
        </div>
    `
    }
    
}
