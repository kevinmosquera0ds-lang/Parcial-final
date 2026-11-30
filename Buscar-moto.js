document.addEventListener("DOMContentLoaded", () => {
    const botonesMarca = document.querySelectorAll(".boton-marca");
    const mensaje = document.getElementById("mensaje");
    const botonVolver = document.getElementById("boton-volver");

    // Al hacer clic en una marca, abrir su página oficial
    botonesMarca.forEach((boton) => {
        boton.addEventListener("click", () => {
            const url = boton.dataset.url;
            const nombre = boton.textContent.trim();

            mensaje.textContent = `Abriendo el sitio de ${nombre}...`;

            const nuevaPestana = window.open(url, "_blank");

            // Si el navegador bloqueó la nueva pestaña
            if (!nuevaPestana) {
                mensaje.textContent = "El navegador bloqueó la ventana. Permite las ventanas emergentes.";
            }
        });
    });

    // Botón volver: cierra el popup y regresa al catálogo
    botonVolver.addEventListener("click", () => {
        if (window.opener && !window.opener.closed) {
            window.opener.focus();
        }
        window.close();
    });
});