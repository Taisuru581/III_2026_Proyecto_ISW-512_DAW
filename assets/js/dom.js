function monedaCRC(monto) {
    return new Intl.NumberFormat("es-CR", { style: "currency", currency: "CRC", maximumFractionDigits: 0 }).format(monto);
}

function leerJSON(ruta) {
    return $.ajax({ url: ruta, type: "GET", dataType: "json", timeout: 12000 });
}

function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, letra => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[letra]);
}
