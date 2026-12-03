import { closeModal } from "../ui/menu.js";

const historyModalContant=document.querySelector('.history-modal__content')
const historyList = document.querySelector('.history-modal__list')
const input=document.querySelector('.search__form__input')
export function renderHistoryItem(){
   
}
export function initHistoryItem(updateWeatherCity,displayWeather){
    console.log('updateWeatherCity:', typeof updateWeatherCity)
    console.log('displayWeather:', typeof displayWeather)
    historyModalContant.addEventListener('click',async(event)=>{
    let element= event.target.closest('.history-modal__item')
        if(element){
        const city = element.textContent.trim()
        console.log(city,element.textContent)
        console.log(element)
        console.log('Выбран город:', city)
        console.log('updateWeatherCity:', typeof updateWeatherCity)
        try{
             let weatherData= await updateWeatherCity(city)
             console.log('Получили погоду:', weatherData)
             displayWeather(weatherData)           
                console.log('cnhfybwf pfuhe;tyf')
                saveHistoryItem(city)
                input.value=city
                closeModal()
        }
        catch(error){
            // showError(historyModalContant,error.message)
            console.error(error)
        }
    }
})


}


export function saveHistoryItem(city){
    console.log(city)
   let history = JSON.parse(localStorage.getItem('key'))
    console.log('Получили обьект')
    console.log(history)
    let cities;
    console.log('до ветвления')
     if(history===null){
        cities = []  
        console.log('Точно пустой')
        console.log('our localstorage is empty')
        console.log('устанавливаем локальное хранилище')
    }
    else{
        cities=history
        console.log('Получили обьект')
         console.log(history)
        console.log(cities)
        console.log('Не пустой')
         console.log(localStorage.getItem('key'))
        console.log('Если есть кеш тогда ')
        console.log(cities)
        console.log(localStorage.getItem('key'))
       
    }
    
    cities = cities.filter((item)=>item!==city) 
    cities.unshift(city)
    cities.splice(5,1)
    localStorage.setItem('key',JSON.stringify(cities))
    console.log(cities)
    getHistory()
}

 

export function getHistory(){
//получаем историю и возвращаем массив
// let history = JSON.parse(localStorage.getItem('key')) ?? []
    let history =JSON.parse(localStorage.getItem('key'))
    console.log('1',history)
    historyList.innerHTML=``
    if(history===null){
        console.log('город отсутвует')
        return
    }
    history.forEach(element => {
        console.log(element)
        createHistoryItem(element)
    });
}
export function createHistoryItem(element){
    //очищать перед запуском и сделать кнопку очистки/обновления
    let historyItem=document.createElement("li")
    const title = document.createElement('h5')
    historyItem.classList.add("history-modal__item")
    title.textContent=`${element}`
    historyItem.append(title)
    historyList.append(historyItem)
    // return {
    //     $city:data.city,
    //     temp:data.temp,
    //     icon:data.icon
    // }
//     1. Создать li через document.createElement().
// 2. Добавить название города.
// 3. Вставить элемент в .history-modal__list.
// 4. Проверить отображение пяти городов.
// 5. Добавить получение актуальной погоды для каждого города.
// Сейчас попробуй реализовать первый пункт в createHistoryItem(). Покажешь код — проверим его вместе. 💪
}

