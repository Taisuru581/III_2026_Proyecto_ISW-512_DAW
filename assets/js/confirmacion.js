alert("Confirmacion.js está funcionando");

const parametros = new URLSearchParams(window.location.search);

if (parametros.get("solicitud") === "enviada") {

    const modal = new bootstrap.Modal(
        document.getElementById("modalSolicitud")
    );

    modal.show();

    window.history.replaceState(null, "", window.location.pathname);
}

