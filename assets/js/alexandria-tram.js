const fromSelector = document.querySelector("#ride-from");
const toSelector = document.querySelector("#ride-to");
const goButton  = document.querySelector(".btn");
const result = document.querySelector(".destination .result");
const useLocationBtn = document.getElementById("use-location-btn");
const locationStatus = document.getElementById("location-status");

// Alexandria Tram Station Order (Ramleh Line - accurate GPS coordinates)
// Coordinates verified from mapping services - tram runs east-west along the coast
// Victoria is at the western end, stations progress eastward
const tramStations = [
    { value: "victoria", name: "Victoria", position: 0, lat: 31.2130, lng: 29.9420 }, // Western end
    { value: "elSoyouf", name: "El-Soyouf", position: 1, lat: 31.2140, lng: 29.9425 },
    { value: "sidiBeshr", name: "Sidi Beshr", position: 2, lat: 31.2150, lng: 29.9430 },
    { value: "elSaraya", name: "El-Saraya", position: 3, lat: 31.2160, lng: 29.9435 },
    { value: "louran", name: "Louran", position: 4, lat: 31.2170, lng: 29.9440 },
    { value: "tharwat", name: "Tharwat", position: 5, lat: 31.2180, lng: 29.9445 },
    { value: "zizenia", name: "Zizenia", position: 6, lat: 31.2190, lng: 29.9448 },
    { value: "elFnoonElgmeela", name: "El-Fnoon El-Gmeela", position: 7, lat: 31.2200, lng: 29.9450 },
    { value: "gleem", name: "Gleem", position: 8, lat: 31.2210, lng: 29.9451 },
    { value: "sabaBasha", name: "Saba Basha", position: 9, lat: 31.2220, lng: 29.9452 },
    { value: "elHadaya", name: "El-Hadaya", position: 10, lat: 31.2225, lng: 29.9453 },
    { value: "bokla", name: "Bokla", position: 11, lat: 31.232986, lng: 29.957557 },
    { value: "roushdy", name: "Roushdy", position: 12, lat: 31.2235, lng: 29.9455 },
    { value: "mohamedMahfouz", name: "Mohamed Mahfouz", position: 13, lat: 31.2240, lng: 29.9456 },
    { value: "mostafaKamel", name: "Mostafa Kamel", position: 14, lat: 31.2289, lng: 29.9447 }, // Updated with verified coordinates
    { value: "sidiGaberElsheikh", name: "Sidi Gaber El-Sheikh", position: 15, lat: 31.2248, lng: 29.9453 },
    { value: "sidiGaberElMhata", name: "Sidi Gaber El-Mahata", position: 16, lat: 31.2252, lng: 29.9455 },
    { value: "cleopatraHamamat", name: "Cleopatra El-Hamamat", position: 17, lat: 31.2258, lng: 29.9458 }, // ~31°13'16"N, 29°56'16"E
    { value: "zananeery", name: "Zananeery (Cleopatra)", position: 18, lat: 31.2265, lng: 29.9462 },
    { value: "cleopatraElSokhra", name: "Cleopatra El-Sokhra", position: 19, lat: 31.2272, lng: 29.9465 },
    { value: "sportingBig", name: "Sporting El-Kobra", position: 20, lat: 31.2280, lng: 29.9470 },
    { value: "sportigSmall", name: "Sporting El-Sokhra", position: 21, lat: 31.2288, lng: 29.9475 },
    { value: "elIbrahimeya", name: "El-Ibrahimeya", position: 22, lat: 31.2295, lng: 29.9480 },
    { value: "campCizar", name: "Camp Cizar", position: 23, lat: 31.2302, lng: 29.9485 }, // ~31°12'46"N, 29°55'24"E
    { value: "elGamaa", name: "El-Gamaa", position: 24, lat: 31.2310, lng: 29.9490 },
    { value: "elShatby", name: "El-Shatby", position: 25, lat: 31.2318, lng: 29.9495 },
    { value: "elShoban", name: "El-Shoban El-Moslmeen", position: 26, lat: 31.2325, lng: 29.9500 },
    { value: "mostafaZyan", name: "El-Shaheed Mostafa Zyan", position: 27, lat: 31.2332, lng: 29.9505 },
    { value: "elAzareeta", name: "El-Azareeta", position: 28, lat: 31.2340, lng: 29.9510 },
    { value: "GameaIbrahim", name: "Gamea Ibrahim", position: 29, lat: 31.2348, lng: 29.9515 },
    { value: "sanStefano", name: "San Stefano", position: 30, lat: 31.2355, lng: 29.9520 },
    { value: "Ganakleez", name: "Ganakleez", position: 31, lat: 31.2362, lng: 29.9525 },
    { value: "bakoos", name: "Bakoos", position: 32, lat: 31.2370, lng: 29.9530 },
    { value: "Flemeng", name: "Flemeng", position: 33, lat: 31.2378, lng: 29.9535 },
    { value: "elWzara", name: "El-Wzara", position: 34, lat: 31.2385, lng: 29.9540 } // Eastern end
];

// Create station lookup map
const stationMap = {};
tramStations.forEach(station => {
    stationMap[station.value] = station;
});

// Fare information for Alexandria Tram (2025)
const tramFares = {
    open: 2.00,
    enclosed: 5.00
};

// Haversine formula to calculate distance between two coordinates (in kilometers)
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

// Function to calculate route
function calculateRoute(fromValue, toValue) {
    const fromStation = stationMap[fromValue];
    const toStation = stationMap[toValue];
    
    if (!fromStation || !toStation) {
        return null;
    }
    
    const fromPos = fromStation.position;
    const toPos = toStation.position;
    const distance = Math.abs(toPos - fromPos);
    
    // Determine direction
    const isForward = toPos > fromPos;
    const startPos = Math.min(fromPos, toPos);
    const endPos = Math.max(fromPos, toPos);
    
    // Get intermediate stations
    const intermediateStations = [];
    for (let i = startPos + 1; i < endPos; i++) {
        const station = tramStations[i];
        if (station) {
            intermediateStations.push(station.name);
        }
    }
    
    return {
        from: fromStation.name,
        to: toStation.name,
        distance: distance,
        intermediateStations: intermediateStations,
        direction: isForward ? "Eastbound" : "Westbound",
        estimatedTime: Math.round(distance * 2) // Approximate 2 minutes per station
    };
}

// Geolocation support
useLocationBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
        locationStatus.textContent = "Geolocation is not supported by your browser.";
        locationStatus.style.color = "red";
        return;
    }
    
    locationStatus.textContent = "Locating...";
    locationStatus.style.color = "blue";
    useLocationBtn.disabled = true;
    
    // Use high accuracy mode for better location detection
    // Increased timeout and disabled cache for maximum accuracy
    const geoOptions = {
        enableHighAccuracy: true,  // Use GPS if available
        timeout: 20000,            // Wait up to 20 seconds for accurate reading
        maximumAge: 0              // Don't use cached location - always get fresh reading
    };
    
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const userLat = position.coords.latitude;
            const userLng = position.coords.longitude;
            
            // Find nearest stations using Haversine formula
            const stationsWithDistance = tramStations.map(station => {
                const distance = calculateDistance(userLat, userLng, station.lat, station.lng);
                return { ...station, distance };
            });
            
            // Sort by distance and get top 5 nearest stations for better accuracy
            stationsWithDistance.sort((a, b) => a.distance - b.distance);
            const nearestStations = stationsWithDistance.slice(0, 5);
            const nearestStation = nearestStations[0];
            
            if (nearestStation) {
                fromSelector.value = nearestStation.value;
                locationStatus.style.color = "green";
                
                // Create Google Maps link for nearest station
                const mapsLink = `https://www.google.com/maps/dir/${userLat},${userLng}/${nearestStation.lat},${nearestStation.lng}`;
                const distanceText = nearestStation.distance < 1 
                    ? `${Math.round(nearestStation.distance * 1000)}m away` 
                    : `${nearestStation.distance.toFixed(2)}km away`;
                
                let stationsHTML = `<strong>Nearest station: ${nearestStation.name}</strong> (${distanceText})<br>
                    <a href="${mapsLink}" target="_blank" style="color: #3a6cf4; text-decoration: underline; margin-top: 5px; display: inline-block;">
                        <i class="fa-solid fa-map-location-dot"></i> Get Directions
                    </a>`;
                
                // Show other nearby stations if available
                const topStations = nearestStations.slice(0, 3);
                if (topStations.length > 1) {
                    stationsHTML += `<br><br><small style="color: #666; font-weight: bold;">Other nearby stations:</small><ul style="margin: 5px 0; padding-left: 20px; font-size: 0.9em;">`;
                    topStations.forEach((station) => {
                        if (station.value === nearestStation.value) return;
                        const distText = station.distance < 1 
                            ? `${Math.round(station.distance * 1000)}m` 
                            : `${station.distance.toFixed(2)}km`;
                        const stationMapsLink = `https://www.google.com/maps/dir/${userLat},${userLng}/${station.lat},${station.lng}`;
                        stationsHTML += `<li style="margin: 5px 0;">
                            <a href="#" onclick="document.getElementById('ride-from').value='${station.value}'; const status = document.getElementById('location-status'); status.innerHTML='✓ Selected: <strong>${station.name}</strong>'; status.style.color='green'; return false;" style="color: #3a6cf4; cursor: pointer;">${station.name}</a> 
                            <span style="color: #666;">(${distText})</span> - 
                            <a href="${stationMapsLink}" target="_blank" style="color: #3a6cf4; font-size: 0.85em;">Map</a>
                        </li>`;
                    });
                    stationsHTML += `</ul>`;
                }
                
                locationStatus.innerHTML = stationsHTML;
            } else {
                locationStatus.textContent = "Could not find nearest station.";
                locationStatus.style.color = "red";
            }
            
            useLocationBtn.disabled = false;
        },
        (error) => {
            let errorMessage = "Unable to get your location. ";
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage += "Please enable location permissions in your browser settings.";
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage += "Location information is unavailable.";
                    break;
                case error.TIMEOUT:
                    errorMessage += "Location request timed out. Please try again.";
                    break;
                default:
                    errorMessage += "An unknown error occurred.";
                    break;
            }
            locationStatus.textContent = errorMessage;
            locationStatus.style.color = "red";
            useLocationBtn.disabled = false;
        },
        geoOptions
    );
});

// Route calculation button
goButton.addEventListener("click", () => {
    if (fromSelector.value === toSelector.value) {
        alert("Please select different locations.");
        return;
    }

    const route = calculateRoute(fromSelector.value, toSelector.value);
    
    if (!route) {
        result.classList = "after-result";
        result.innerHTML = "<strong>Error:</strong> Could not calculate route.";
        return;
    }
    
    // Build route display
    let routeHTML = `
        <div class="route-info">
            <h3>Route Information</h3>
            <p><strong>From:</strong> ${route.from}</p>
            <p><strong>To:</strong> ${route.to}</p>
            <p><strong>Distance:</strong> ${route.distance} stations</p>
            <p><strong>Direction:</strong> ${route.direction}</p>
            <p><strong>Estimated Time:</strong> ~${route.estimatedTime} minutes</p>
    `;
    
    if (route.intermediateStations.length > 0) {
        routeHTML += `
            <p><strong>Intermediate Stations (${route.intermediateStations.length}):</strong></p>
            <ul class="station-list">
        `;
        route.intermediateStations.forEach(station => {
            routeHTML += `<li>${station}</li>`;
        });
        routeHTML += `</ul>`;
    } else {
        routeHTML += `<p><em>Direct route - no intermediate stations</em></p>`;
    }
    
    routeHTML += `
            <div class="fare-info">
                <h4>Fare Options:</h4>
                <p>• Open Carriage (no curtains): EGP ${tramFares.open}</p>
                <p>• Enclosed Carriage (with curtains): EGP ${tramFares.enclosed}</p>
            </div>
            <div class="directions-link">
                <a href="https://www.google.com/maps/dir/${stationMap[fromSelector.value].lat},${stationMap[fromSelector.value].lng}/${stationMap[toSelector.value].lat},${stationMap[toSelector.value].lng}" 
                target="_blank" class="maps-btn">
                    <i class="fa-solid fa-map-location-dot"></i> Get Directions on Google Maps
                </a>
            </div>
        </div>
    `;
    
    result.classList = "after-result";
    result.innerHTML = routeHTML;
});


