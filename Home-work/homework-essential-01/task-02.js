const mapModal = document.getElementById("map-modal");
const mapModalTitle = document.getElementById("map-modal-title");
const mapModalAddress = document.getElementById("map-modal-address");
const mapCoords = document.getElementById("map-coords");
const hotelMapFrame = document.getElementById("hotel-map-frame");
const externalMapLink = document.getElementById("external-map-link");
const closeMapBtn = document.getElementById("close-map-btn");
const mapButtons = document.querySelectorAll(".map-button");

const detectLocationBtn = document.getElementById("detect-location-btn");
const geoStatus = document.getElementById("geo-status");

// Build an OpenStreetMap embed URL centered on the hotel's coordinates
function buildOsmEmbedUrl(lat, lng) {
    const delta = 0.02;
    const minLng = (lng - delta).toFixed(4);
    const minLat = (lat - delta).toFixed(4);
    const maxLng = (lng + delta).toFixed(4);
    const maxLat = (lat + delta).toFixed(4);
    return `https://www.openstreetmap.org/export/embed.html?bbox=${minLng}%2C${minLat}%2C${maxLng}%2C${maxLat}&layer=mapnik&marker=${lat}%2C${lng}`;
}

function openHotelMap(button) {
    const { hotelName, hotelAddress, lat, lng } = button.dataset;
    const parsedLat = Number(lat);
    const parsedLng = Number(lng);

    mapModalTitle.textContent = hotelName;
    mapModalAddress.textContent = hotelAddress;
    mapCoords.textContent = `Координаты: ${parsedLat.toFixed(4)}, ${parsedLng.toFixed(4)}`;
    hotelMapFrame.src = buildOsmEmbedUrl(parsedLat, parsedLng);
    externalMapLink.href = `https://www.google.com/maps?q=${parsedLat},${parsedLng}`;

    mapModal.hidden = false;
    document.body.style.overflow = "hidden";
}

function closeHotelMap() {
    mapModal.hidden = true;
    hotelMapFrame.src = "";
    document.body.style.overflow = "";
}

mapButtons.forEach((button) => {
    button.addEventListener("click", () => openHotelMap(button));
});

closeMapBtn.addEventListener("click", closeHotelMap);

mapModal.addEventListener("click", (event) => {
    if (event.target.dataset.closeModal === "true") {
        closeHotelMap();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mapModal.hidden) {
        closeHotelMap();
    }
});

// Geolocation API handler from Lesson 1 (getCurrentPosition + error codes)
function updateLocation(position) {
    const { latitude, longitude, accuracy } = position.coords;
    geoStatus.classList.remove("is-error");
    geoStatus.textContent = `Широта: ${latitude.toFixed(4)}, Долгота: ${longitude.toFixed(4)} (точность ~${Math.round(accuracy)} м)`;
}

function handleError(error) {
    geoStatus.classList.add("is-error");

    switch (error.code) {
        case 1:
            geoStatus.textContent = "Ошибка (1 - PERMISSION_DENIED): доступ к геолокации запрещён.";
            break;
        case 2:
            geoStatus.textContent = "Ошибка (2 - POSITION_UNAVAILABLE): данные о местоположении недоступны.";
            break;
        case 3:
            geoStatus.textContent = "Ошибка (3 - TIMEOUT): превышено время ожидания ответа.";
            break;
        default:
            geoStatus.textContent = "Ошибка (0 - UNKNOWN_ERROR): не удалось определить местоположение.";
            break;
    }
}

detectLocationBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
        geoStatus.classList.add("is-error");
        geoStatus.textContent = "Ваш браузер не поддерживает Geolocation API.";
        return;
    }

    geoStatus.classList.remove("is-error");
    geoStatus.textContent = "Определяем координаты...";

    navigator.geolocation.getCurrentPosition(updateLocation, handleError, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
    });
});
