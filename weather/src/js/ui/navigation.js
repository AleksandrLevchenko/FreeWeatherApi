let navigationBtn=document.querySelector('.location-image')

navigationBtn.addEventListener('click',()=>{
    navigator.geolocation.getCurrentPosition((pos)=>{
        loadWeatherByCoords(pos.coords.latitude,pos.coords.longitude)
    })
})