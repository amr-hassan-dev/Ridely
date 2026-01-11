const mainSection = document.querySelector("main")

// Cairo Metro Stations Data
const metroStations = {
    // Line 1
    "helwan": { name: "Helwan", line: 1, position: 0, lat: 29.8444, lng: 31.3331 },
    "ainHelwan": { name: "Ain Helwan", line: 1, position: 1, lat: 29.8500, lng: 31.3400 },
    "helwanUniversity": { name: "Helwan University", line: 1, position: 2, lat: 29.8600, lng: 31.3500 },
    "wadiHof": { name: "Wadi Hof", line: 1, position: 3, lat: 29.8700, lng: 31.3600 },
    "hadayekHelwan": { name: "Hadayek Helwan", line: 1, position: 4, lat: 29.8800, lng: 31.3700 },
    "elMaasara": { name: "El-Maasara", line: 1, position: 5, lat: 29.8900, lng: 31.3800 },
    "toraElBalad": { name: "Tora El-Balad", line: 1, position: 6, lat: 29.9000, lng: 31.3900 },
    "kozzika": { name: "Kozzika", line: 1, position: 7, lat: 29.9100, lng: 31.4000 },
    "toraElAsmant": { name: "Tora El-Asmant", line: 1, position: 8, lat: 29.9200, lng: 31.4100 },
    "sakanatElMaadi": { name: "Sakanat El-Maadi", line: 1, position: 9, lat: 29.9300, lng: 31.4200 },
    "maadi": { name: "Maadi", line: 1, position: 10, lat: 29.9600, lng: 31.2600 },
    "hadayekElMaadi": { name: "Hadayek El-Maadi", line: 1, position: 11, lat: 29.9700, lng: 31.2700 },
    "darElSalam": { name: "Dar El-Salam", line: 1, position: 12, lat: 29.9800, lng: 31.2800 },
    "elZahraa": { name: "El-Zahraa", line: 1, position: 13, lat: 29.9900, lng: 31.2900 },
    "marGirgis": { name: "Mar Girgis", line: 1, position: 14, lat: 30.0000, lng: 31.3000 },
    "elMalekElSaleh": { name: "El-Malek El-Saleh", line: 1, position: 15, lat: 30.0100, lng: 31.3100 },
    "alSayyedaZeinab": { name: "Al-Sayyeda Zeinab", line: 1, position: 16, lat: 30.0200, lng: 31.3200 },
    "saadZaghloul": { name: "Saad Zaghloul", line: 1, position: 17, lat: 30.0300, lng: 31.3300 },
    "sadat": { name: "Sadat", line: 1, position: 18, lat: 30.0444, lng: 31.2356, transfer: [2] },
    "gamalAbdelNasser": { name: "Gamal Abdel Nasser", line: 1, position: 19, lat: 30.0500, lng: 31.2400 },
    "urabi": { name: "Urabi", line: 1, position: 20, lat: 30.0600, lng: 31.2500 },
    "shohadaa": { name: "Shohadaa", line: 1, position: 21, lat: 30.0700, lng: 31.2600, transfer: [2] },
    "ghamra": { name: "Ghamra", line: 1, position: 22, lat: 30.0800, lng: 31.2700 },
    "elDemerdash": { name: "El-Demerdash", line: 1, position: 23, lat: 30.0900, lng: 31.2800 },
    "manshietElSadr": { name: "Manshiet El-Sadr", line: 1, position: 24, lat: 30.1000, lng: 31.2900 },
    "kobriElQobba": { name: "Kobri El-Qobba", line: 1, position: 25, lat: 30.1100, lng: 31.3000 },
    "hamamatElQobba": { name: "Hamamat El-Qobba", line: 1, position: 26, lat: 30.1200, lng: 31.3100 },
    "sarayElQobba": { name: "Saray El-Qobba", line: 1, position: 27, lat: 30.1300, lng: 31.3200 },
    "hadayeqElZaitoun": { name: "Hadayeq El-Zaitoun", line: 1, position: 28, lat: 30.1400, lng: 31.3300 },
    "helmietElZaitoun": { name: "Helmiet El-Zaitoun", line: 1, position: 29, lat: 30.1500, lng: 31.3400 },
    "elMarg": { name: "El-Marg", line: 1, position: 30, lat: 30.1600, lng: 31.3500 },
    
    // Line 2
    "shubraElKheima": { name: "Shubra El Kheima", line: 2, position: 0, lat: 30.1300, lng: 31.2400 },
    "kolleyetElZeraa": { name: "Kolleyet El-Zeraa", line: 2, position: 1, lat: 30.1200, lng: 31.2300 },
    "mezallat": { name: "Mezallat", line: 2, position: 2, lat: 30.1100, lng: 31.2200 },
    "khalafawy": { name: "Khalafawy", line: 2, position: 3, lat: 30.1000, lng: 31.2100 },
    "stTeresa": { name: "St. Teresa", line: 2, position: 4, lat: 30.0900, lng: 31.2000 },
    "rodElFarag": { name: "Rod El-Farag", line: 2, position: 5, lat: 30.0800, lng: 31.1900 },
    "massara": { name: "Massara", line: 2, position: 6, lat: 30.0700, lng: 31.1800 },
    "alShohadaa": { name: "Al-Shohadaa", line: 2, position: 7, lat: 30.0700, lng: 31.2600, transfer: [1] },
    "attaba": { name: "Attaba", line: 2, position: 8, lat: 30.0600, lng: 31.2500, transfer: [3] },
    "mohamedNaguib": { name: "Mohamed Naguib", line: 2, position: 9, lat: 30.0500, lng: 31.2400 },
    "opera": { name: "Opera", line: 2, position: 10, lat: 30.0444, lng: 31.2356 },
    "dokki": { name: "Dokki", line: 2, position: 11, lat: 30.0400, lng: 31.2200 },
    "bohooth": { name: "Bohooth", line: 2, position: 12, lat: 30.0300, lng: 31.2100 },
    "cairoUniversity": { name: "Cairo University", line: 2, position: 13, lat: 30.0200, lng: 31.2000 },
    "faisal": { name: "Faisal", line: 2, position: 14, lat: 30.0100, lng: 31.1900 },
    "giza": { name: "Giza", line: 2, position: 15, lat: 30.0000, lng: 31.1800 },
    "omElMasryeen": { name: "Om El-Masryeen", line: 2, position: 16, lat: 29.9900, lng: 31.1700 },
    "sakiatMekki": { name: "Sakiat Mekki", line: 2, position: 17, lat: 29.9800, lng: 31.1600 },
    "elMounib": { name: "El-Mounib", line: 2, position: 18, lat: 29.9700, lng: 31.1500 },
    
    // Line 3
    "attaba3": { name: "Attaba", line: 3, position: 0, lat: 30.0600, lng: 31.2500, transfer: [2] },
    "nasser": { name: "Nasser", line: 3, position: 1, lat: 30.0700, lng: 31.2600 },
    "abbassia": { name: "Abbassia", line: 3, position: 2, lat: 30.0800, lng: 31.2700 },
    "fairZone": { name: "Fair Zone", line: 3, position: 3, lat: 30.0900, lng: 31.2800 },
    "stadium": { name: "Stadium", line: 3, position: 4, lat: 30.1000, lng: 31.2900 },
    "kolleyetElBanat": { name: "Kolleyet El-Banat", line: 3, position: 5, lat: 30.1100, lng: 31.3000 },
    "alAhram": { name: "Al-Ahram", line: 3, position: 6, lat: 30.1200, lng: 31.3100 },
    "haroun": { name: "Haroun", line: 3, position: 7, lat: 30.1300, lng: 31.3200 },
    "alNozha": { name: "Al-Nozha", line: 3, position: 8, lat: 30.1400, lng: 31.3300 },
    "nemraSitta": { name: "Nemra Sitta", line: 3, position: 9, lat: 30.1500, lng: 31.3400 },
    "nemraKhamsa": { name: "Nemra Khamsa", line: 3, position: 10, lat: 30.1600, lng: 31.3500 },
    "nemraArbaa": { name: "Nemra Arbaa", line: 3, position: 11, lat: 30.1700, lng: 31.3600 },
    "nemraTalaata": { name: "Nemra Talaata", line: 3, position: 12, lat: 30.1800, lng: 31.3700 },
    "nemraEtneen": { name: "Nemra Etneen", line: 3, position: 13, lat: 30.1900, lng: 31.3800 },
    "nemraWahed": { name: "Nemra Wahed", line: 3, position: 14, lat: 30.2000, lng: 31.3900 },
    "adlyMansour": { name: "Adly Mansour", line: 3, position: 15, lat: 30.2100, lng: 31.4000 }
};

// Fare calculation function for Cairo Metro
function calculateMetroFare(stations) {
    if (stations <= 9) return 8;
    if (stations <= 16) return 10;
    if (stations <= 23) return 15;
    return 20;
}

// Route calculation
const fromSelector = document.querySelector("#ride-from");
const toSelector = document.querySelector("#ride-to");
const goButton = document.querySelector(".btn");
const result = document.querySelector(".destination .result");
const useLocationBtn = document.getElementById("use-location-btn");
const locationStatus = document.getElementById("location-status");

function calculateRoute(fromValue, toValue) {
    if (!fromValue || !toValue) return null;
    
    const fromStation = metroStations[fromValue];
    const toStation = metroStations[toValue];
    
    if (!fromStation || !toStation) return null;
    
    // Same line route
    if (fromStation.line === toStation.line) {
        const distance = Math.abs(toStation.position - fromStation.position);
        const direction = toStation.position > fromStation.position ? "Forward" : "Backward";
        const startPos = Math.min(fromStation.position, toStation.position);
        const endPos = Math.max(fromStation.position, toStation.position);
        
        const intermediateStations = [];
        const lineStations = Object.values(metroStations).filter(s => s.line === fromStation.line);
        lineStations.sort((a, b) => a.position - b.position);
        
        for (let i = startPos + 1; i < endPos; i++) {
            const station = lineStations.find(s => s.position === i);
            if (station) intermediateStations.push(station.name);
        }
        
        return {
            from: fromStation.name,
            to: toStation.name,
            distance: distance,
            intermediateStations: intermediateStations,
            direction: direction,
            line: fromStation.line,
            transfers: [],
            estimatedTime: Math.round(distance * 2.5),
            fare: calculateMetroFare(distance)
        };
    } else {
        // Need transfer - find best transfer point
        // Common transfer stations: Sadat (Line 1-2), Shohadaa (Line 1-2), Attaba (Line 2-3)
        let transferStation = null;
        
        if ((fromStation.line === 1 && toStation.line === 2) || (fromStation.line === 2 && toStation.line === 1)) {
            transferStation = metroStations["sadat"] || metroStations["alShohadaa"];
        } else if ((fromStation.line === 2 && toStation.line === 3) || (fromStation.line === 3 && toStation.line === 2)) {
            transferStation = metroStations["attaba"];
        } else if ((fromStation.line === 1 && toStation.line === 3) || (fromStation.line === 3 && toStation.line === 1)) {
            // Transfer via Line 2
            transferStation = metroStations["sadat"];
        }
        
        if (transferStation) {
            const leg1 = calculateRoute(fromValue, transferStation.line === fromStation.line ? fromValue : Object.keys(metroStations).find(k => metroStations[k].name === transferStation.name && metroStations[k].line === fromStation.line));
            const leg2 = calculateRoute(Object.keys(metroStations).find(k => metroStations[k].name === transferStation.name && metroStations[k].line === toStation.line), toValue);
            
            return {
                from: fromStation.name,
                to: toStation.name,
                transfer: transferStation.name,
                leg1: leg1,
                leg2: leg2,
                totalDistance: (leg1?.distance || 0) + (leg2?.distance || 0),
                transfers: [transferStation.name],
                estimatedTime: Math.round(((leg1?.distance || 0) + (leg2?.distance || 0)) * 2.5 + 5), // +5 min for transfer
                fare: calculateMetroFare((leg1?.distance || 0) + (leg2?.distance || 0))
            };
        }
    }
    
    return null;
}

// Geolocation support
if (useLocationBtn) {
    useLocationBtn.addEventListener("click", () => {
        if (!navigator.geolocation) {
            locationStatus.textContent = "Geolocation is not supported by your browser.";
            locationStatus.style.color = "red";
            return;
        }
        
        locationStatus.textContent = "Locating...";
        locationStatus.style.color = "blue";
        useLocationBtn.disabled = true;
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;
                
                let nearestStation = null;
                let minDistance = Infinity;
                
                Object.values(metroStations).forEach(station => {
                    const distance = Math.sqrt(
                        Math.pow(station.lat - userLat, 2) + 
                        Math.pow(station.lng - userLng, 2)
                    );
                    
                    if (distance < minDistance) {
                        minDistance = distance;
                        nearestStation = station;
                    }
                });
                
                if (nearestStation) {
                    const stationKey = Object.keys(metroStations).find(k => 
                        metroStations[k].name === nearestStation.name && 
                        metroStations[k].line === nearestStation.line
                    );
                    if (stationKey) {
                        fromSelector.value = stationKey;
                        const mapsLink = `https://www.google.com/maps/dir/${userLat},${userLng}/${nearestStation.lat},${nearestStation.lng}`;
                        locationStatus.innerHTML = `Nearest station: <a href="${mapsLink}" target="_blank" style="color: #3a6cf4;">${nearestStation.name} (Line ${nearestStation.line})</a>`;
                        locationStatus.style.color = "green";
                    }
                } else {
                    locationStatus.textContent = "Could not find nearest station.";
                    locationStatus.style.color = "red";
                }
                
                useLocationBtn.disabled = false;
            },
            (error) => {
                locationStatus.textContent = "Unable to get your location. Please select manually.";
                locationStatus.style.color = "red";
                useLocationBtn.disabled = false;
            }
        );
    });
}

// Route calculation button
if (goButton) {
    goButton.addEventListener("click", () => {
        if (!fromSelector.value || !toSelector.value) {
            alert("Please select both origin and destination stations.");
            return;
        }
        
        if (fromSelector.value === toSelector.value) {
            alert("Please select different stations.");
            return;
        }
        
        const route = calculateRoute(fromSelector.value, toSelector.value);
        
        if (!route) {
            result.classList = "after-result";
            result.innerHTML = "<strong>Error:</strong> Could not calculate route.";
            return;
        }
        
        let routeHTML = `
            <div class="route-info">
                <h3>Route Information</h3>
                <p><strong>From:</strong> ${route.from}</p>
                <p><strong>To:</strong> ${route.to}</p>
        `;
        
        if (route.transfer) {
            routeHTML += `
                <p><strong>Transfer at:</strong> ${route.transfer}</p>
                <p><strong>Total Distance:</strong> ${route.totalDistance} stations</p>
                <p><strong>Estimated Time:</strong> ~${route.estimatedTime} minutes (including transfer time)</p>
                <p><strong>Fare:</strong> EGP ${route.fare}</p>
            `;
        } else {
            routeHTML += `
                <p><strong>Line:</strong> Line ${route.line}</p>
                <p><strong>Distance:</strong> ${route.distance} stations</p>
                <p><strong>Direction:</strong> ${route.direction}</p>
                <p><strong>Estimated Time:</strong> ~${route.estimatedTime} minutes</p>
                <p><strong>Fare:</strong> EGP ${route.fare}</p>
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
            }
        }
        
        const fromStation = metroStations[fromSelector.value];
        const toStation = metroStations[toSelector.value];
        
        routeHTML += `
                <div class="directions-link">
                    <a href="https://www.google.com/maps/dir/${fromStation.lat},${fromStation.lng}/${toStation.lat},${toStation.lng}" 
                        target="_blank" class="maps-btn">
                        <i class="fa-solid fa-map-location-dot"></i> Get Directions on Google Maps
                    </a>
                </div>
            </div>
        `;
        
        result.classList = "after-result";
        result.innerHTML = routeHTML;
    });
}

console.log("Cairo Metro route finder loaded.");