const titulosCarrusel = ["Tu antojo, a tu manera.", "Un mundo de sabores.", "Comparte un momento dulce."];
const textosCarrusel = ["Fresas frescas, crema suave y un toque personal. Descubre el sabor de Fresas BeLi en el corazón de Poás.", "Explora combinaciones creativas, toppings y postres preparados para alegrar tu día.", "Celebra con tus personas favoritas. Tenemos una propuesta para cada antojo."];

async function cargarInicio() {
    try {
        const [productos, destacados] = await Promise.all([cargarProductos(), leerJSON("assets/datos/destacados.json")]);
        const carrusel = destacados.carrusel.map(i => productos[i]).filter(Boolean);
        document.getElementById("carouselContenido").innerHTML = carrusel.map((p, i) => `
            <div class="carousel-item ${i === 0 ? "active" : ""}">
                <div class="row align-items-center g-4"><div class="col-md-6 hero-copy"><p class="eyebrow">Hecho con amor en Poás</p><h1>${titulosCarrusel[i] || "Disfruta Fresas BeLi"}</h1><p>${textosCarrusel[i] || "Descubre nuestro menú."}</p><a class="btn btn-beli me-2 mb-2" href="menu.html">Ver menú</a><a class="btn btn-outline-beli mb-2" href="eventos.html">Cotizar evento</a></div><div class="col-md-6"><img class="hero-image" src="${escaparHTML(p.imagen)}" alt="${escaparHTML(p.nombre)}"></div></div>
            </div>`).join("");
        document.getElementById("carouselIndicadores").innerHTML = carrusel.map((p, i) => `<button type="button" data-bs-target="#carouselBeli" data-bs-slide-to="${i}" class="${i === 0 ? "active" : ""}" ${i === 0 ? 'aria-current="true"' : ""} aria-label="Diapositiva ${i + 1}"></button>`).join("");
        if (carrusel.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const control = new bootstrap.Carousel("#carouselBeli", { interval: 7000, pause: "hover" });
            control.cycle();
        }
        document.getElementById("productosDestacados").innerHTML = destacados.productos.map(i => productos[i]).filter(Boolean).map(p => `
            <div class="col-md-4"><article class="cream_box"><img class="cream_img" src="${escaparHTML(p.imagen)}" alt="${escaparHTML(p.nombre)}" loading="lazy"><div class="product-copy"><h3 class="h5">${escaparHTML(p.nombre)}</h3><p>${escaparHTML(p.ingredientes)}</p><p class="price_text mb-0">${monedaCRC(p.precio)}</p></div></article></div>`).join("");
    } catch (error) {
        document.getElementById("productosDestacados").textContent = "No se pudieron cargar los productos. Consulta el menú o vuelve a intentarlo.";
    }
    try {
        const data = await leerJSON("assets/datos/servicios.json");
        document.getElementById("serviciosLista").innerHTML = data.servicios.map(s => `<div class="col-md-4"><article class="services_box"><span class="service-number">${escaparHTML(s.icono)}</span><h3>${escaparHTML(s.titulo)}</h3><p>${escaparHTML(s.descripcion)}</p><a href="${escaparHTML(s.enlace)}">${escaparHTML(s.texto)} →</a></article></div>`).join("");
    } catch (error) {
        document.getElementById("serviciosLista").textContent = "No se pudieron cargar los servicios.";
    }
}

cargarInicio();
