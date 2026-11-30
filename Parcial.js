document.addEventListener("DOMContentLoaded", function () {

    // ---------- Botón del catálogo: abre Buscar-moto.html en una ventana emergente ----------
    const btnBuscar = document.getElementById("boton-buscar");

    if (btnBuscar) {
        btnBuscar.addEventListener("click", function () {
            const ancho = 500;
            const alto = 600;

            // Centro de la ventana del navegador donde está el catálogo
            const izquierda = window.screenX + (window.outerWidth - ancho) / 2;
            const arriba = window.screenY + (window.outerHeight - alto) / 2;

            const ventana = window.open(
                "Buscar-moto.html",
                "buscarMoto",
                "width=" + ancho + ",height=" + alto +
                ",left=" + Math.round(izquierda) + ",top=" + Math.round(arriba) +
                ",resizable=yes,scrollbars=yes"
            );

            // Si el navegador bloqueó la ventana emergente, abre la página normal
            if (!ventana) {
                window.location.href = "Buscar-moto.html";
            }
        });
    }

    // ---------- Botón "Volver": cierra la ventana emergente ----------
    const btnVolver = document.getElementById("boton-volver");

    if (btnVolver) {
        btnVolver.addEventListener("click", function () {
            if (window.opener) {
                // Es una ventana emergente: se cierra y queda el catálogo
                window.close();
            } else {
                // Se abrió como página normal: regresa al catálogo
                window.location.href = "Parcial-2.html";
            }
        });
    }

    // ---------- Botones de marcas: abren la página oficial ----------
    const botonesMarca = document.querySelectorAll(".boton-marca");
    const mensaje = document.getElementById("mensaje");

    botonesMarca.forEach(function (boton) {
        boton.addEventListener("click", function () {
            const marca = boton.dataset.marca;
            const url = boton.dataset.url;

            if (mensaje) {
                mensaje.textContent = "Abriendo " + marca + "...";
            }

            window.open(url, "_blank", "noopener,noreferrer");
        });
    });

});