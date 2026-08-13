// Mostrar formulario

function mostrarFormulario() {

    const formulario = document.getElementById("formularioProducto");

    formulario.classList.remove("oculto");
}


// Ocultar formulario

function ocultarFormulario() {

    const formulario = document.getElementById("formularioProducto");

    formulario.classList.add("oculto");
}


// Registrar producto

document.getElementById("productoForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const descripcion = document.getElementById("descripcion").value;
    const precio = document.getElementById("precio").value;
    const inventario = document.getElementById("inventario").value;
    const estado = document.getElementById("estado").value;

    alert(
        "Producto registrado correctamente.\n\n" +
        "Producto: " + nombre + "\n" +
        "Descripción: " + descripcion + "\n" +
        "Precio: $" + precio + "\n" +
        "Inventario: " + inventario + "\n" +
        "Estado: " + estado
    );

    document.getElementById("productoForm").reset();

    ocultarFormulario();

});


// Buscar productos

function buscarProducto() {

    const texto = document
        .getElementById("buscarProducto")
        .value
        .toLowerCase();

    const filas = document.querySelectorAll("#tablaProductos tr");

    filas.forEach(function(fila) {

        const contenido = fila.textContent.toLowerCase();

        if (contenido.includes(texto)) {

            fila.style.display = "";

        } else {

            fila.style.display = "none";

        }

    });

}