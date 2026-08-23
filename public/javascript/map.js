
        const map = new mapboxgl.Map({
    accessToken: maptoken,
    container: 'map',
    center: coordinates,
    zoom: 9
});

const marker1 = new mapboxgl.Marker({color:'red'})
    .setLngLat(coordinates)
    .setPopup(
        new mapboxgl.Popup({ offset: 25 }).setHTML(
            `<p class="popup-text">You'll be living here!</p>`
        )  
    )
    .addTo(map);
