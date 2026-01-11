// Cairo Buses Page JavaScript
console.log("Cairo Buses page loaded");

// Fare information for Cairo Buses
const cairoBusFares = {
    standard: 10,
    airConditioned: 20
};

// Popular destinations in Cairo
const cairoDestinations = {
    tahrir: {
        name: "Tahrir Square",
        lat: 30.0444,
        lng: 31.2356,
        routes: ["Multiple bus lines, Metro Line 1 & 2"],
        fare: "EGP 10 (Standard) / EGP 20 (AC)",
        tips: "Central location. Many buses pass through. Also accessible via Metro (Sadat station)."
    },
    pyramids: {
        name: "Giza Pyramids",
        lat: 29.9792,
        lng: 31.1342,
        routes: ["Bus 355, 357, 900 from Tahrir"],
        fare: "EGP 10 (Standard) / EGP 20 (AC)",
        tips: "Take bus from Tahrir Square or Giza Metro station. Journey takes about 45-60 minutes."
    },
    airport: {
        name: "Cairo Airport",
        lat: 30.1125,
        lng: 31.4000,
        routes: ["Airport Bus 356, 400 from Tahrir"],
        fare: "EGP 20 (AC recommended)",
        tips: "Airport buses run regularly. AC buses are more comfortable for this journey."
    },
    khanElKhalili: {
        name: "Khan El-Khalili",
        lat: 30.0475,
        lng: 31.2625,
        routes: ["Bus 400, 900 from Tahrir"],
        fare: "EGP 10 (Standard) / EGP 20 (AC)",
        tips: "Famous bazaar. Take bus to Ataba or walk from Metro (Ataba station)."
    },
    egyptianMuseum: {
        name: "Egyptian Museum",
        lat: 30.0478,
        lng: 31.2336,
        routes: ["Multiple buses, Metro Line 1 (Sadat station)"],
        fare: "EGP 10 (Standard) / EGP 20 (AC)",
        tips: "Very close to Tahrir Square. Easy to reach by bus or Metro."
    },
    citadel: {
        name: "Cairo Citadel",
        lat: 30.0292,
        lng: 31.2614,
        routes: ["Bus 72, 88 from Tahrir"],
        fare: "EGP 10 (Standard) / EGP 20 (AC)",
        tips: "Historic fortress. Buses run from downtown Cairo."
    },
    zamalek: {
        name: "Zamalek",
        lat: 30.0600,
        lng: 31.2200,
        routes: ["Bus 400, 900"],
        fare: "EGP 10 (Standard) / EGP 20 (AC)",
        tips: "Upscale neighborhood on Gezira Island. Multiple bus routes available."
    },
    maadi: {
        name: "Maadi",
        lat: 29.9600,
        lng: 31.2600,
        routes: ["Bus 72, 88, Metro Line 1"],
        fare: "EGP 10 (Standard) / EGP 20 (AC)",
        tips: "Residential area. Metro Line 1 is the fastest option."
    }
};

const useLocationBtn = document.getElementById("use-location-btn");
const locationStatus = document.getElementById("location-status");
const destinationSelect = document.getElementById("destination-select");
const findRouteBtn = document.getElementById("find-route-btn");
const routeResult = document.getElementById("route-result");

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
                
                // Find nearest destination
                let nearestDest = null;
                let minDistance = Infinity;
                
                Object.entries(cairoDestinations).forEach(([key, dest]) => {
                    const distance = Math.sqrt(
                        Math.pow(dest.lat - userLat, 2) + 
                        Math.pow(dest.lng - userLng, 2)
                    );
                    
                    if (distance < minDistance) {
                        minDistance = distance;
                        nearestDest = { key, ...dest };
                    }
                });
                
                if (nearestDest) {
                    destinationSelect.value = nearestDest.key;
                    const mapsLink = `https://www.google.com/maps/dir/${userLat},${userLng}/${nearestDest.lat},${nearestDest.lng}`;
                    locationStatus.innerHTML = `Nearest destination: <a href="${mapsLink}" target="_blank" style="color: #3a6cf4;">${nearestDest.name}</a>`;
                    locationStatus.style.color = "green";
                } else {
                    locationStatus.textContent = "Could not find nearest destination.";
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

// Route finder
if (findRouteBtn) {
    findRouteBtn.addEventListener("click", () => {
        const destinationKey = destinationSelect.value;
        
        if (!destinationKey) {
            alert("Please select a destination.");
            return;
        }
        
        const destination = cairoDestinations[destinationKey];
        
        if (!destination) {
            routeResult.innerHTML = "<p style='color: red;'>Destination not found.</p>";
            return;
        }
        
        const routeHTML = `
            <div class="route-info">
                <h4>Route to ${destination.name}</h4>
                <p><strong>Bus Routes:</strong> ${destination.routes.join(", ")}</p>
                <p><strong>Fare:</strong> ${destination.fare}</p>
                <p><strong>Tips:</strong> ${destination.tips}</p>
                <div class="directions-link">
                    <a href="https://www.google.com/maps/search/${destination.name.replace(/\s+/g, '+')}+Cairo" 
                       target="_blank" class="maps-btn">
                        <i class="fa-solid fa-map-location-dot"></i> View on Google Maps
                    </a>
                </div>
            </div>
        `;
        
        routeResult.innerHTML = routeHTML;
        routeResult.style.display = "block";
    });
}

// Function to get fare based on bus type
function getCairoBusFare(busType) {
    return cairoBusFares[busType] || cairoBusFares.standard;
}

console.log("Cairo Buses route finder loaded.");

