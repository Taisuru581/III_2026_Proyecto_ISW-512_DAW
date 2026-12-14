
const formEmpleo = document.getElementById("formEmpleo");
const nacimiento = document.getElementById("nacimiento");
const edad = document.getElementById("edad");
const ingreso = document.getElementById("ingreso");
const mensajeEmpleo = document.getElementById("mensajeEmpleo");

const hoy = new Date();

nacimiento.max = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;

function calcularEdad() {
    if (!nacimiento.value) {
        edad.value = "";
        return null;
    }

    const partes = nacimiento.value.split("-").map(Number);
    const fecha = new Date(partes[0], partes[1] - 1, partes[2]);
    const actual = new Date();

    let resultado = actual.getFullYear() - fecha.getFullYear();
    const mes = actual.getMonth() - fecha.getMonth();

    if (mes < 0 || (mes === 0 && actual.getDate() < fecha.getDate())) {
        resultado--;
    }

    if (fecha > actual || resultado < 0 || resultado > 120) {
        edad.value = "";
        nacimiento.setCustomValidity("Ingresa una fecha de nacimiento válida.");
        return null;
    }

    nacimiento.setCustomValidity("");
    edad.value = resultado;

    return resultado;
}

nacimiento.addEventListener("input", function () {
    nacimiento.setCustomValidity("");
    calcularEdad();
});

ingreso.addEventListener("input", function () {
    document.getElementById("montoIngreso").textContent =
        monedaCRC(Number(ingreso.value));
});

document.getElementById("montoIngreso").textContent =
    monedaCRC(Number(ingreso.value));

formEmpleo.addEventListener("submit", function (evento) {

    mensajeEmpleo.textContent = "";

    if (calcularEdad() === null || !formEmpleo.checkValidity()) {
        evento.preventDefault();
        formEmpleo.reportValidity();
        return;
    }

    const grados = Array.from(
        formEmpleo.querySelectorAll("[data-grado]:checked")
    );

    if (grados.length === 0) {
        evento.preventDefault();

        mensajeEmpleo.textContent =
            "Selecciona al menos un grado académico.";

        formEmpleo.querySelector("[data-grado]").focus();

        return;
    }

    document.getElementById("gradoAcademico").value =
        grados.map(function (grado) {
            return grado.value;
        }).join(", ");

    mensajeEmpleo.textContent = "Enviando solicitud…";
});
