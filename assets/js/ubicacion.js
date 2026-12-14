const mapaBeli = document.getElementById("mapaBeli");
const estadoUbicacion = document.getElementById("estadoUbicacion");
const modoRuta = document.getElementById("modoRuta");
const botonLocalizar = document.getElementById("localizar");
const rutaExterna = document.getElementById("rutaExterna");
const googleMapsKey = "AIzaSyDSU3xAAUle-TqCV7FFMoIfBDbiwiuA_F4";
const destinoGoogle = "Fresas BeLi, San Pedro de Poás, Alajuela, Costa Rica";
let origenRuta = "";

async function iniciarMapa() {
    const parametros = new URLSearchParams({
        key: googleMapsKey,
        q: destinoGoogle,
        language: "es",
        region: "CR"
    });

    mapaBeli.src = `https://www.google.com/maps/embed/v1/place?${parametros}`;
}

function mostrarRuta() {
    if (!origenRuta) return;

    const modo = modoRuta.value;

    const externos = new URLSearchParams({
        api: "1",
        origin: origenRuta,
        destination: destinoGoogle,
        travelmode: modo
    });

    rutaExterna.href = `https://www.google.com/maps/dir/?${externos}`;
    rutaExterna.textContent = "Abrir ruta en Google Maps";

    const parametros = new URLSearchParams({
        key: googleMapsKey,
        origin: origenRuta,
        destination: destinoGoogle,
        mode: modo,
        language: "es",
        region: "CR"
    });

    mapaBeli.src = `https://www.google.com/maps/embed/v1/directions?${parametros}`;

    estadoUbicacion.textContent =
        "Ubicación obtenida. Google Maps calculará la ruta en el mapa.";
}

botonLocalizar.addEventListener("click", function () {
    if (!navigator.geolocation) {
        estadoUbicacion.textContent = "Tu navegador no admite geolocalización. Usa el enlace de Google Maps.";
        return;
    }
    botonLocalizar.disabled = true;
    estadoUbicacion.textContent = "Solicitando permiso de ubicación…";
    navigator.geolocation.getCurrentPosition(function (posicion) {
        origenRuta = `${posicion.coords.latitude},${posicion.coords.longitude}`;
        mostrarRuta();
        botonLocalizar.disabled = false;
    }, function (error) {
        estadoUbicacion.textContent = error.code === 1 ? "Permiso de ubicación denegado. Puedes habilitarlo o usar el enlace de Google Maps." : "No se pudo obtener tu ubicación. Verifica la conexión y los permisos.";
        botonLocalizar.disabled = false;
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
});
modoRuta.addEventListener("change", mostrarRuta);
iniciarMapa();
