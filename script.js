const formulario = document.getElementById("formulario");
const tabla = document.getElementById("tablaRegistros");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    let nombre = document.getElementById("nombre");
    let comentario = document.getElementById("comentario");
    let equipo = document.getElementById("equipo");
    let terminos = document.getElementById("terminos");
    let tipo = document.querySelector('input[name="tipo"]:checked');

    let errorNombre = document.getElementById("errorNombre");
    let errorComentario = document.getElementById("errorComentario");
    let errorEquipo = document.getElementById("errorEquipo");
    let errorTipo = document.getElementById("errorTipo");
    let errorTerminos = document.getElementById("errorTerminos");

    errorNombre.textContent = "";
    errorComentario.textContent = "";
    errorEquipo.textContent = "";
    errorTipo.textContent = "";
    errorTerminos.textContent = "";

    nombre.classList.remove("input-error");
    comentario.classList.remove("input-error");
    equipo.classList.remove("input-error");

    let valido = true;

    if (nombre.value.trim() === "") {
        errorNombre.textContent = "Ingresa tu nombre.";
        nombre.classList.add("input-error");
        valido = false;
    }

    if (comentario.value.trim() === "") {
        errorComentario.textContent = "Escribe un comentario.";
        comentario.classList.add("input-error");
        valido = false;
    }

    if (equipo.value === "") {
        errorEquipo.textContent = "Selecciona un equipo.";
        equipo.classList.add("input-error");
        valido = false;
    }

    if (tipo === null) {
        errorTipo.textContent = "Selecciona una opción.";
        valido = false;
    }

    if (!terminos.checked) {
        errorTerminos.textContent = "Debes aceptar la confirmación.";
        valido = false;
    }

    if (!valido) {
        return;
    }

    let fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${nombre.value}</td>
        <td>${equipo.value}</td>
        <td>${tipo.value}</td>
        <td>${comentario.value}</td>
    `;

    tabla.appendChild(fila);

    formulario.reset();
});