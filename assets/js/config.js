const configBeli = {
    googleMapsKey: "",
    rapidApiSymbolsKey: "",
    rapidApiConvertKey: "",
    destinoGoogle: "Fresas BeLi, San Pedro de Poás, Alajuela, Costa Rica"
};

async function obtenerConfiguracion() {
    if (["localhost", "127.0.0.1", "::1", "[::1]"].includes(location.hostname)) {
        try {
            const respuesta = await fetch("assets/js/config.local.json", { cache: "no-store" });
            if (respuesta.ok) return { ...configBeli, ...await respuesta.json() };
        } catch (error) {
            return configBeli;
        }
    }
    return configBeli;
}
