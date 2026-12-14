async function cargarGaleria() {
    try {
        const data = await leerJSON("assets/datos/galeria.json");
        document.getElementById("galeriaLista").innerHTML = data.imagenes.map((foto, i) => `<div class="col-sm-6 col-lg-4"><button type="button" class="gallery-item" data-index="${i}"><img src="${escaparHTML(foto.imagen)}" alt="${escaparHTML(foto.titulo)}" loading="lazy"><span>${escaparHTML(foto.titulo)}</span></button></div>`).join("");
        $("#galeriaLista .gallery-item").on("click", function () {
            const foto = data.imagenes[Number(this.dataset.index)];
            $("#imagenAmpliada").attr({ src: foto.imagen, alt: foto.titulo });
            $("#tituloGaleria").text(foto.titulo);
            bootstrap.Modal.getOrCreateInstance(document.getElementById("modalGaleria")).show();
        });
    } catch (error) {
        document.getElementById("galeriaLista").textContent = "No se pudo cargar la galería.";
    }
}

cargarGaleria();
