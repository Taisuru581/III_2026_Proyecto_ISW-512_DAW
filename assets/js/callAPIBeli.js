
var datos = { platillos: [] };
var categoriaActual = "ALL";
var solicitudCambio = 0;

function cargarProductos() {
    return $.ajax({
        url: "assets/datos/productos.json",
        type: "GET",
        dataType: "json",
        timeout: 12000,
        success: function (data) {
            datos = data;
        }
    }).then(function (data) {
        return data.platillos;
    });
}

function CallServiceMenuAjax(tipo) {
    categoriaActual = tipo;
    cargarProductos().then(function () {
        OnSuccess(datos, categoriaActual);
    }, OnError);
    return false;
}

function OnSuccess(data, tipo) {
    datos = data;
    CargaMenu(tipo);
}

function OnError(jqXHR, textStatus, errorThrown) {
    document.getElementById("estadoMenu").textContent =
        "No se pudo cargar el menú. Abre el sitio con Live Server o vuelve a intentarlo.";
}

function registrarMoneda(tipo, moneda) {
    if (tipo === 1) {
        sessionStorage.setItem("moneda", moneda);
        return moneda;
    }

    return sessionStorage.getItem("moneda") || "CRC";
}

function formatearPrecio(precio) {
    let moneda = registrarMoneda(2, "");
    let tipoCambio = Number(sessionStorage.getItem("tipoCambio")) || 1;

    if (moneda === "CRC") return monedaCRC(precio);

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(precio * tipoCambio);
}

function CargaMenu(tipo) {
    categoriaActual = tipo;

    let menucontainer = document.getElementById("menu-container-id");
    let menuitem = "";
    let cantidad = 0;

    datos.platillos.forEach(function (platillo) {

        if (tipo.toUpperCase() === "ALL" ||
            platillo.clasificacion.toUpperCase() === tipo.toUpperCase()) {

            menuitem += `
                <article class="col-lg-6 menu-item">
                    <img src="${escaparHTML(platillo.imagen)}"
                        class="menu-img"
                        alt="${escaparHTML(platillo.nombre)}"
                        loading="lazy">

                    <div class="menu-details">
                        <div class="menu-content">
                            <h2>${escaparHTML(platillo.nombre)}</h2>
                            <span class="menu-dots" aria-hidden="true"></span>
                            <span class="menu-price">
                                ${formatearPrecio(platillo.precio)}
                            </span>
                        </div>

                        <p class="menu-ingredients">
                            ${escaparHTML(platillo.ingredientes)}
                        </p>
                    </div>
                </article>`;

            cantidad++;
        }
    });

    menucontainer.innerHTML = menuitem;

    document.getElementById("estadoMenu").textContent =
        cantidad + " producto(s)";
}

function callTipoCambio(tipo, moneda) {

    let host = "currency-conversion-and-exchange-rates.p.rapidapi.com";
    let estado = document.getElementById("estadoMoneda");

    switch (tipo) {

        case 1:

            registrarMoneda(1, "CRC");
            sessionStorage.setItem("tipoCambio", "1");
            document.getElementById("tipoCambio").value = "CRC";

            obtenerConfiguracion().then(function (config) {

                if (!config.rapidApiSymbolsKey) return;

                $.ajax({
                    url: "https://" + host + "/symbols",
                    method: "GET",
                    dataType: "json",
                    timeout: 12000,
                    headers: {
                        "X-RapidAPI-Key": config.rapidApiSymbolsKey,
                        "X-RapidAPI-Host": host
                    },
                    success: function (data) {
                        OnSuccessTC(data, tipo, moneda);
                    },
                    error: function () {
                        if (registrarMoneda(2, "") === "CRC" &&
                            solicitudCambio === 0) {

                            estado.textContent =
                                "No se pudieron consultar los nombres de monedas. Se mantienen las opciones CRC y USD.";
                        }
                    }
                });

            });

            break;

        case 2:

            let solicitud = ++solicitudCambio;

            if (moneda === "CRC") {

                registrarMoneda(1, "CRC");
                sessionStorage.setItem("tipoCambio", "1");

                estado.textContent =
                    "Precios base en colones costarricenses.";

                CargaMenu(categoriaActual);

                break;
            }

            if (moneda !== "USD") break;

            estado.textContent = "Consultando el tipo de cambio…";

            obtenerConfiguracion().then(function (config) {

                if (solicitud !== solicitudCambio) return;

                if (!config.rapidApiConvertKey) {
                    OnErrorTC("Falta configurar la clave de RapidAPI.");
                    return;
                }

                $.ajax({
                    url: "https://" + host + "/convert?from=CRC&to=USD&amount=1",
                    method: "GET",
                    dataType: "json",
                    timeout: 12000,
                    headers: {
                        "X-RapidAPI-Key": config.rapidApiConvertKey,
                        "X-RapidAPI-Host": host
                    },
                    success: function (data) {

                        if (solicitud === solicitudCambio) {
                            OnSuccessTC(data, tipo, moneda);
                        }
                    },
                    error: function () {

                        if (solicitud === solicitudCambio) {
                            OnErrorTC("No se pudo consultar RapidAPI.");
                        }
                    }
                });

            });

            break;
    }

    return false;
}

function OnSuccessTC(data, tipo, moneda) {

    switch (tipo) {

        case 1:

            if (!data.symbols) return;

            Object.entries(data.symbols).forEach(function ([llave, valor]) {

                if (llave === "CRC" || llave === "USD") {

                    let nombre = typeof valor === "string"
                        ? valor
                        : valor && (valor.description || valor.name);

                    if (nombre) {
                        document.querySelector(
                            '#tipoCambio option[value="' + llave + '"]'
                        ).textContent = nombre;
                    }
                }
            });

            break;

        case 2:

            let tcMonto = Number(
                data.info && data.info.rate != null
                    ? data.info.rate
                    : data.result
            );

            if (data.success === false ||
                !Number.isFinite(tcMonto) ||
                tcMonto <= 0) {

                OnErrorTC("RapidAPI devolvió un tipo de cambio inválido.");

                return;
            }

            sessionStorage.setItem("tipoCambio", tcMonto.toString());

            registrarMoneda(1, moneda);

            document.getElementById("estadoMoneda").textContent =
                "Tipo de cambio: ₡1 = $" + tcMonto.toFixed(6) + " (RapidAPI).";

            CargaMenu(categoriaActual);

            break;
    }
}

function OnErrorTC(mensaje) {

    registrarMoneda(1, "CRC");

    sessionStorage.setItem("tipoCambio", "1");

    document.getElementById("tipoCambio").value = "CRC";

    document.getElementById("estadoMoneda").textContent =
        mensaje + " Los precios se mantienen en colones.";

    CargaMenu(categoriaActual);
}
