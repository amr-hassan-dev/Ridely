// Alexandria Buses Page JavaScript
console.log("Alexandria Buses page loaded");

// Fare information for Alexandria Buses
const alexandriaBusFares = {
    standard: { min: 0.50, max: 1.50 },
    corniche: { min: 1.00, max: 1.50 },
    cityCenter: { min: 0.50, max: 1.00 },
    suburban: { min: 1.00, max: 1.50 }
};

// Popular destinations in Alexandria
const alexandriaDestinations = {
    corniche: {
        name: "Corniche (Beach Area)",
        lat: 31.2000,
        lng: 29.9000,
        routes: ["Bus 15, 20, 25 along Corniche"],
        fare: "EGP 1.00 - 1.50",
        tips: "Buses run frequently along the Corniche. Look for buses heading east or west."
    },
    ramlStation: {
        name: "Raml Station (Downtown)",
        lat: 31.1981,
        lng: 29.8947,
        routes: ["Multiple bus lines from all areas"],
        fare: "EGP 0.50 - 1.00",
        tips: "Central hub - most buses pass through here."
    },
    sidiGaber: {
        name: "Sidi Gaber",
        lat: 31.2200,
        lng: 29.9600,
        routes: ["Bus 10, 12, 18"],
        fare: "EGP 0.50 - 1.00",
        tips: "Near the train station. Good connection point."
    },
    montazah: {
        name: "Montazah Palace",
        lat: 31.2900,
        lng: 30.0100,
        routes: ["Bus 5, 8, 15"],
        fare: "EGP 1.00 - 1.50",
        tips: "Beautiful palace and gardens. Buses run regularly."
    },
    qaitbay: {
        name: "Qaitbay Citadel",
        lat: 31.2139,
        lng: 29.8856,
        routes: ["Bus 15, 20 along Corniche"],
        fare: "EGP 1.00 - 1.50",
        tips: "Historic fortress. Take any bus along the Corniche."
    },
    library: {
        name: "Bibliotheca Alexandrina",
        lat: 31.2089,
        lng: 29.9092,
        routes: ["Bus 15, 20, 25"],
        fare: "EGP 1.00 - 1.50",
        tips: "Famous library. Buses stop nearby on Corniche."
    },
    airport: {
        name: "Alexandria Airport",
        lat: 31.1839,
        lng: 29.9489,
        routes: ["Bus 7, 12, Airport Shuttle"],
        fare: "EGP 1.00 - 1.50",
        tips: "Check for airport-specific buses or take regular bus to nearby area."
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
                
                Object.entries(alexandriaDestinations).forEach(([key, dest]) => {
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
        
        const destination = alexandriaDestinations[destinationKey];
        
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
                    <a href="https://www.google.com/maps/search/${destination.name.replace(/\s+/g, '+')}+Alexandria" 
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

// Function to get fare based on route type
function getAlexandriaBusFare(routeType) {
    return alexandriaBusFares[routeType] || alexandriaBusFares.standard;
}

console.log("Alexandria Buses route finder loaded.");
