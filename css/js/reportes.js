function generarReporte() {

    const fechaInicio =
        document.getElementById("fechaInicio").value;

    const fechaFin =
        document.getElementById("fechaFin").value;


    if (fechaInicio === "" || fechaFin === "") {

        alert("Selecciona una fecha inicial y una fecha final.");

        return;
    }


    if (fechaInicio > fechaFin) {

        alert("La fecha inicial no puede ser mayor que la fecha final.");

        return;
    }


    alert(
        "Reporte generado correctamente.\n\n" +
        "Desde: " + fechaInicio + "\n" +
        "Hasta: " + fechaFin
    );

} 