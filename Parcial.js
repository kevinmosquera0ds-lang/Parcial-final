document.addEventListener("DOMContentLoaded", function () {

    // ----------  Botón del catálogo----------
    const btnBuscar = document.getElementById("btn-buscar");

    if (btnBuscar) {
        btnBuscar.addEventListener("click", function () {
            window.location.href = "Buscar-Moto.html";
        });
    }

    // ---- Botón "Volver"----------
    const btnVolver = document.getElementById("btn-volver");

    if (btnVolver) {
        btnVolver.addEventListener("click", function () {
            window.location.href = "Parcial-2.html";
        });
    }

    // ----------  Botones de marcas----------
    const botonesMarca = document.querySelectorAll(".boton-marca");
    const mensaje = document.getElementById("mensaje");

    botonesMarca.forEach(function (boton) {
        boton.addEventListener("click", function () {
            const marca = boton.dataset.marca;
            const url = boton.dataset.url;

            if (mensaje) {
                mensaje.textContent = "Abriendo " + marca + "...";
            
                setTimeout(function () {
                mensaje.textContent = "";
                }, 5000);
            }

            window.open(url, "_blank", "noopener,noreferrer");
        });
    });

    // ----- Formulario de interesados----
    const formulario = document.getElementById("form-interesado");
    const mensajeRegistro = document.getElementById("mensaje-registro");
    const modalElemento = document.getElementById("modalInteresado");
    const CLAVE = "interesados";

    // Lee la lista guardada 
    function obtenerInteresados() {
        try {
            return JSON.parse(localStorage.getItem(CLAVE)) || [];
        } catch (error) {
            return [];
        }
    }

    if (formulario) {
        formulario.addEventListener("submit", function (evento) {
           
            evento.preventDefault();

            // Si algún campo es inválido, muestra los avisos en rojo y se detiene
            if (!formulario.checkValidity()) {
                formulario.classList.add("was-validated");
                return;
            }

            // Crear l registro con los datos del formulario
            const interesado = {
                nombre: document.getElementById("nombre").value.trim(),
                correo: document.getElementById("correo").value.trim(),
                celular: document.getElementById("celular").value.trim(),
                fecha: new Date().toLocaleString("es-CO")
            };

            
            const lista = obtenerInteresados();
            lista.push(interesado);
            localStorage.setItem(CLAVE, JSON.stringify(lista));

            // Confirma al usuario
            if (mensajeRegistro) {
                mensajeRegistro.textContent =
                    "¡Gracias, " + interesado.nombre + "! Quedaste registrado.";
            }

        
            formulario.reset();
            formulario.classList.remove("was-validated");

            const modal = bootstrap.Modal.getInstance(modalElemento);
            if (modal) {
                modal.hide();
            }
        });

        // Si cierran la ventana sin guardar
        modalElemento.addEventListener("hidden.bs.modal", function () {
            formulario.reset();
            formulario.classList.remove("was-validated");
        });
    }

});