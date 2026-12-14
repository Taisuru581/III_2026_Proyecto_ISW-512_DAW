const formularioEvento = document.getElementById("formEvento");
const productoEvento = document.getElementById("productoEvento");
const cantidadEvento = document.getElementById("cantidadEvento");
const enlaceEvento = document.getElementById("whatsappEvento");

function calcularCotizacion() {
    const producto = datos.platillos[Number(productoEvento.value)];
    const cantidad = Number(cantidadEvento.value);
    if (productoEvento.value === "" || !producto || !Number.isInteger(cantidad) || cantidad < 1 || cantidad > 10000) {
        for (const id of ["precioEvento", "subtotalEvento", "descuentoEvento", "totalEvento", "personaEvento"]) document.getElementById(id).textContent = "—";
        enlaceEvento.removeAttribute("href");
        enlaceEvento.classList.add("disabled");
        enlaceEvento.setAttribute("aria-disabled", "true");
        document.getElementById("estadoEvento").textContent = "Selecciona un producto y una cantidad válida.";
        return;
    }
    const subtotal = producto.precio * cantidad;
    const descuento = cantidad >= 10 ? Math.round(subtotal * 0.10) : 0;
    const total = subtotal - descuento;
    document.getElementById("fotoEvento").src = producto.imagen;
    document.getElementById("fotoEvento").alt = producto.nombre;
    document.getElementById("nombreEvento").textContent = producto.nombre;
    document.getElementById("precioEvento").textContent = monedaCRC(producto.precio);
    document.getElementById("subtotalEvento").textContent = monedaCRC(subtotal);
    document.getElementById("descuentoEvento").textContent = `${monedaCRC(descuento)} (${cantidad >= 10 ? 10 : 0}%)`;
    document.getElementById("totalEvento").textContent = monedaCRC(total);
    document.getElementById("personaEvento").textContent = monedaCRC(total / cantidad);
    document.getElementById("estadoEvento").textContent = cantidad >= 10 ? "Se aplicó el descuento del 10%." : `Agrega ${10 - cantidad} unidad(es) para obtener el descuento.`;
    const tipo = document.getElementById("tipoEvento").value;
    const mensaje = `Hola Fresas BeLi. Quisiera consultar esta cotización para ${tipo}:\nProducto: ${producto.nombre}\nCantidad: ${cantidad}\nSubtotal: ${monedaCRC(subtotal)}\nDescuento: ${monedaCRC(descuento)}\nTotal estimado: ${monedaCRC(total)}.`;
    enlaceEvento.href = `https://wa.me/50650080710?text=${encodeURIComponent(mensaje)}`;
    enlaceEvento.classList.remove("disabled");
    enlaceEvento.setAttribute("aria-disabled", "false");
}

async function iniciarEventos() {
    try {
        const productos = await cargarProductos();
        productoEvento.innerHTML = productos.map((p, i) => `<option value="${i}">${escaparHTML(p.nombre)} — ${monedaCRC(p.precio)}</option>`).join("");
        productoEvento.disabled = false;
        document.getElementById("calcularEvento").disabled = false;
        calcularCotizacion();
    } catch (error) {
        document.getElementById("estadoEvento").textContent = "No se pudieron cargar los productos. Intenta recargar la página.";
    }
}

formularioEvento.addEventListener("submit", function (evento) {
    evento.preventDefault();
    calcularCotizacion();
});
formularioEvento.addEventListener("input", calcularCotizacion);
formularioEvento.addEventListener("change", calcularCotizacion);
iniciarEventos();
