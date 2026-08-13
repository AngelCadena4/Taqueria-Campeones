// Mostrar formulario

function mostrarFormulario() {

    const formulario = document.getElementById("formularioPedido");

    formulario.classList.remove("oculto");
}


// Ocultar formulario

function ocultarFormulario() {

    const formulario = document.getElementById("formularioPedido");

    formulario.classList.add("oculto");
}


// Registrar pedido

document.getElementById("pedidoForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const cliente = document.getElementById("cliente").value;
    const producto = document.getElementById("producto").value;
    const total = document.getElementById("total").value;
    const estado = document.getElementById("estado").value;

    alert(
        "Pedido registrado correctamente.\n\n" +
        "Cliente: " + cliente + "\n" +
        "Producto: " + producto + "\n" +
        "Total: $" + total + "\n" +
        "Estado: " + estado
    );

    document.getElementById("pedidoForm").reset();

    ocultarFormulario();

});


// Buscar pedidos

function buscarPedido() {

    const texto = document
        .getElementById("buscarPedido")
        .value
        .toLowerCase();

    const filas = document.querySelectorAll("#tablaPedidos tr");

    filas.forEach(function(fila) {

        const contenido = fila.textContent.toLowerCase();

        if (contenido.includes(texto)) {

            fila.style.display = "";

        } else {

            fila.style.display = "none";

        }

    });

}