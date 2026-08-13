// Mostrar formulario

function mostrarFormulario() {

    const formulario = document.getElementById("formularioCliente");

    formulario.classList.remove("oculto");
}


// Ocultar formulario

function ocultarFormulario() {

    const formulario = document.getElementById("formularioCliente");

    formulario.classList.add("oculto");
}


// Registrar cliente

document.getElementById("clienteForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const correo = document.getElementById("correo").value;
    const direccion = document.getElementById("direccion").value;

    alert(
        "Cliente registrado correctamente.\n\n" +
        "Nombre: " + nombre + "\n" +
        "Teléfono: " + telefono + "\n" +
        "Correo: " + correo + "\n" +
        "Dirección: " + direccion
    );

    document.getElementById("clienteForm").reset();

    ocultarFormulario();

});


// Buscar clientes

function buscarCliente() {

    const texto = document
        .getElementById("buscarCliente")
        .value
        .toLowerCase();

    const filas = document.querySelectorAll("#tablaClientes tr");

    filas.forEach(function(fila) {

        const contenido = fila.textContent.toLowerCase();

        if (contenido.includes(texto)) {

            fila.style.display = "";

        } else {

            fila.style.display = "none";

        }

    });

} 