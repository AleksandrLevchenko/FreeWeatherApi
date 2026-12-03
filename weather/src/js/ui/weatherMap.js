let mapInstance=null;

export function showMap(lat,lon){
  
    let mapContainer = document.querySelector('#map')
    if(!mapContainer){
        console.log('conteiner not found')
      return  
    }
    
     // Очищаем карту, если она уже есть
     // Если карта уже создана — удаляем её правильно, через Leaflet
     // 🟢 ПРАВИЛЬНЫЙ СБРОС КАРТЫ:
    // Если экземпляр карты Leaflet уже существует, уничтожаем его через встроенный метод.
    // Это очистит память и события, но СОХРАНИТ сам тег <div> в HTML.
   
    if(mapInstance){
      mapInstance.remove()
      mapInstance=null
    }
    try{
      // Инициализируем карту, передавая DOM-элемент
      mapInstance = L.map(mapContainer).setView([lat, lon], 10);
      const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    });
    
     

    

    osm.addTo(mapInstance)      
  L.marker([lat, lon]).addTo(mapInstance);
  // 🟢 ИСПРАВЛЕНИЕ БАГА ОТОБРАЖЕНИЯ (Инвалидация размеров):
        // Так как карта рендерится динамически в weatherContainer, Leaflet может неправильно
        // рассчитать свои размеры, из-за чего карта превращается в "серые квадраты".
        // Этот вызов заставляет её перерисоваться корректно:
        setTimeout(() => {
          if (mapInstance) {
              mapInstance.invalidateSize();
          }
      }, 100);

  } catch (error) {
      console.error('Ошибка при инициализации карты Leaflet:', error);
  }
}

