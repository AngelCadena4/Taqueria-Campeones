// Mostrar formulario

function mostrarFormulario() {

    const formulario = document.getElementById("formularioRepartidor");

    formulario.classList.remove("oculto");
}


// Ocultar formulario

function ocultarFormulario() {

    const formulario = document.getElementById("formularioRepartidor");

    formulario.classList.add("oculto");
}


// Registrar repartidor

document.getElementById("repartidorForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const vehiculo = document.getElementById("vehiculo").value;
    const disponibilidad = document.getElementById("disponibilidad").value;

    alert(
        "Repartidor registrado correctamente.\n\n" +
        "Nombre: " + nombre + "\n" +
        "Teléfono: " + telefono + "\n" +
        "Vehículo: " + vehiculo + "\n" +
        "Disponibilidad: " + disponibilidad
    );

    document.getElementById("repartidorForm").reset();

    ocultarFormulario();

});


// Buscar repartidores

function buscarRepartidor() {

    const texto = document
        .getElementById("buscarRepartidor")
        .value
        .toLowerCase();

    const filas = document.querySelectorAll("#tablaRepartidores tr");

    filas.forEach(function(fila) {

        const contenido = fila.textContent.toLowerCase();

        if (contenido.includes(texto)) {

            fila.style.display = "";

        } else {

            fila.style.display = "none";

        }

    });

}  