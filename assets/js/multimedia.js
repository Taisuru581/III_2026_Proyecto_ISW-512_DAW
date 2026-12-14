function prepararMusica() {
    const audio = document.getElementById("musicaAmbiente");
    const estado = document.getElementById("estadoMusica");
    if (!audio) return;

    const claveActiva = "beli.musica.activa";
    const claveTiempo = "beli.musica.tiempo";
    const claveVolumen = "beli.musica.volumen";
    let saliendo = false;

    function guardarTiempo() {
        if (audio.readyState > 0) {
            sessionStorage.setItem(claveTiempo, audio.currentTime);
        }
    }

    function restaurarTiempo() {
        const tiempo = Number(sessionStorage.getItem(claveTiempo) || 0);
        if (Number.isFinite(tiempo) && tiempo >= 0 && tiempo < audio.duration) {
            audio.currentTime = tiempo;
        }
    }

    function iniciarMusica() {
        if (sessionStorage.getItem(claveActiva) === "false") return;
        audio.play().catch(error => {
            if (error.name === "NotAllowedError") {
                estado.textContent = "Pulsa reproducir para escuchar la música.";
            }
        });
    }

    audio.volume = Number(sessionStorage.getItem(claveVolumen) || 0.25);
    audio.addEventListener("loadedmetadata", restaurarTiempo, { once: true });
    audio.addEventListener("play", () => {
        sessionStorage.setItem(claveActiva, "true");
        estado.textContent = "";
        document.querySelectorAll("video").forEach(video => video.pause());
    });
    audio.addEventListener("pause", () => {
        if (!saliendo) {
            sessionStorage.setItem(claveActiva, "false");
            guardarTiempo();
        }
    });
    audio.addEventListener("volumechange", () => {
        sessionStorage.setItem(claveVolumen, audio.volume);
    });
    audio.addEventListener("error", () => {
        estado.textContent = "Audio no disponible.";
    });
    window.addEventListener("pagehide", () => {
        saliendo = true;
        guardarTiempo();
        audio.pause();
    });
    window.addEventListener("pageshow", evento => {
        if (evento.persisted) {
            saliendo = false;
            restaurarTiempo();
            iniciarMusica();
        }
    });

    if (audio.readyState > 0) restaurarTiempo();
    iniciarMusica();
}

async function prepararMultimedia() {
    for (const medio of document.querySelectorAll("[data-media]")) {
        const estado = medio.nextElementSibling;
        try {
            const respuesta = await fetch(medio.dataset.media, { method: "HEAD" });
            if (!respuesta.ok) throw new Error("Archivo no disponible");
            medio.src = medio.dataset.media;
            if (medio.tagName === "AUDIO") medio.volume = 0.25;
            medio.addEventListener("error", () => { estado.textContent = "No se pudo reproducir el archivo multimedia."; });
            medio.addEventListener("play", () => {
                for (const otro of document.querySelectorAll("audio, video")) if (otro !== medio) otro.pause();
            });
        } catch (error) {
            estado.textContent = "Contenido multimedia próximamente disponible.";
            medio.hidden = true;
        }
    }
}

prepararMusica();
prepararMultimedia();
