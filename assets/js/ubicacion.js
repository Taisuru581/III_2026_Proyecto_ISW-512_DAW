const mapaBeli = document.getElementById("mapaBeli");
const estadoUbicacion = document.getElementById("estadoUbicacion");
const modoRuta = document.getElementById("modoRuta");
const botonLocalizar = document.getElementById("localizar");
const rutaExterna = document.getElementById("rutaExterna");
let configuracionMapa = configBeli;
let origenRuta = "";

async function iniciarMapa() {
    configuracionMapa = await obtenerConfiguracion();
    const destino = configuracionMapa.destinoGoogle;
    if (configuracionMapa.googleMapsKey) {
        const parametros = new URLSearchParams({ key: configuracionMapa.googleMapsKey, q: destino, language: "es", region: "CR" });
        mapaBeli.src = `https://www.google.com/maps/embed/v1/place?${parametros}`;
    } else {
        mapaBeli.src = `https://maps.google.com/maps?q=${encodeURIComponent(destino)}&output=embed`;
        estadoUbicacion.textContent = "Mapa de consulta. Para mostrar rutas dentro del sitio, configura la clave de Google Maps Embed API.";
    }
}

function mostrarRuta() {
    if (!origenRuta) return;
    const destino = configuracionMapa.destinoGoogle;
    const modo = modoRuta.value;
    const externos = new URLSearchParams({ api: "1", origin: origenRuta, destination: destino, travelmode: modo });
    rutaExterna.href = `https://www.google.com/maps/dir/?${externos}`;
    rutaExterna.textContent = "Abrir ruta en Google Maps";
    if (configuracionMapa.googleMapsKey) {
        const parametros = new URLSearchParams({ key: configuracionMapa.googleMapsKey, origin: origenRuta, destination: destino, mode: modo, language: "es", region: "CR" });
        mapaBeli.src = `https://www.google.com/maps/embed/v1/directions?${parametros}`;
        estadoUbicacion.textContent = "Ubicación obtenida. Google Maps calculará la ruta en el mapa.";
    } else {
        estadoUbicacion.textContent = "Ubicación obtenida. Abre la ruta en Google Maps; falta configurar la clave para verla aquí.";
    }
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
