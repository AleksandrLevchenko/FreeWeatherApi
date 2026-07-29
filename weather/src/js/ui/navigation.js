let navigationBtn=document.querySelectorAll('.location-image')

navigationBtn.addEventlistener('click',()=>{
    navigator.geolocation.getCurrentPosition((pos)=>{
        loadWeatherByCoords(pos.coords.latitude,pos.coords.altitude)
    })
})