export function showMap(lat,lon){
  
    let mapContainer = document.querySelector('#map')
    if(!mapContainer){
        console.log('conteiner not found')
      return  
    }
    
     // Очищаем карту, если она уже есть
    mapContainer.innerHTML = ''; 
    
    const map = L.map(mapContainer).setView([lat, lon], 10);

    const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    });

    osm.addTo(map)      
  L.marker([lat, lon]).addTo(map);
}

