(function () {
    "use strict";

    /* ---------- Toast (aviso no bloqueante) ---------- */
    var toast = document.getElementById("toast");
    var toastTexto = document.getElementById("toast-texto");
    var toastCerrar = document.getElementById("toast-cerrar");
    var toastTimer = null;

    function mostrarToast(mensaje, duracion) {
        if (!toast) {
            return;
        }
        toastTexto.textContent = mensaje;
        toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(ocultarToast, duracion || 6000);
    }

    function ocultarToast() {
        if (toast) {
            toast.hidden = true;
        }
    }

    if (toastCerrar) {
        toastCerrar.addEventListener("click", ocultarToast);
    }

    function bienvenida() {
        mostrarToast("¡Gracias por visitar Nass Food!");
    }

    /* ---------- Formulario de registro ---------- */
    var formulario = document.getElementById("formulario");
    var mensajeForm = document.getElementById("form-mensaje");

    var campos = {
        nombre: document.getElementById("nombre"),
        correo: document.getElementById("correo"),
        telefono: document.getElementById("telefono"),
        informacion: document.getElementById("informacion")
    };

    function errorDe(nombreCampo) {
        return document.getElementById(nombreCampo + "-error");
    }

    function marcarError(nombreCampo, mensaje, elemento) {
        var destino = errorDe(nombreCampo);
        if (destino) {
            destino.textContent = mensaje;
        }
        if (elemento) {
            elemento.setAttribute("aria-invalid", "true");
        }
    }

    function limpiarError(nombreCampo, elemento) {
        var destino = errorDe(nombreCampo);
        if (destino) {
            destino.textContent = "";
        }
        if (elemento) {
            elemento.removeAttribute("aria-invalid");
        }
    }

    function limpiarTodos() {
        ["nombre", "correo", "telefono", "comida", "informacion"].forEach(function (nombreCampo) {
            limpiarError(nombreCampo, campos[nombreCampo]);
        });
        mensajeForm.textContent = "";
        mensajeForm.className = "form-mensaje";
    }

    function esCorreoValido(valor) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor);
    }

    function validar() {
        var errores = [];
        var nombre = campos.nombre.value.trim();
        var correo = campos.correo.value.trim();
        var telefono = campos.telefono.value.trim();
        var comida = formulario.querySelector('input[name="comida"]:checked');
        var primerRadio = formulario.querySelector('input[name="comida"]');

        if (nombre === "") {
            errores.push({ campo: "nombre", el: campos.nombre, msg: "Debe ingresar su nombre." });
        }

        if (correo === "") {
            errores.push({ campo: "correo", el: campos.correo, msg: "Debe ingresar su correo electrónico." });
        } else if (!esCorreoValido(correo)) {
            errores.push({ campo: "correo", el: campos.correo, msg: "Ingrese un correo válido, por ejemplo nombre@ejemplo.com." });
        }

        if (telefono === "") {
            errores.push({ campo: "telefono", el: campos.telefono, msg: "Debe ingresar su número de contacto." });
        } else if (!/^[0-9]+$/.test(telefono)) {
            errores.push({ campo: "telefono", el: campos.telefono, msg: "El teléfono solo debe contener números." });
        }

        if (!comida) {
            errores.push({ campo: "comida", el: primerRadio, msg: "Debe seleccionar una especialidad." });
        }

        if (!campos.informacion.checked) {
            errores.push({ campo: "informacion", el: campos.informacion, msg: "Debe aceptar recibir información para completar el registro." });
        }

        return errores;
    }

    function mostrarDatos(nombre, correo) {
        mensajeForm.className = "form-mensaje form-mensaje-exito";
        mensajeForm.innerHTML = "";

        var titulo = document.createElement("strong");
        titulo.textContent = "¡Gracias por registrarte en Nass Food!";

        var detalle = document.createElement("p");
        detalle.textContent = "Cliente: " + nombre + " · Correo: " + correo;

        mensajeForm.appendChild(titulo);
        mensajeForm.appendChild(detalle);
        mensajeForm.focus();
    }

    if (formulario) {
        formulario.addEventListener("submit", function (event) {
            event.preventDefault();
            limpiarTodos();

            var errores = validar();

            if (errores.length > 0) {
                errores.forEach(function (error) {
                    marcarError(error.campo, error.msg, error.campo === "comida" ? null : error.el);
                });

                mensajeForm.className = "form-mensaje form-mensaje-error";
                mensajeForm.textContent = errores.length === 1
                    ? "Revisa el campo señalado para continuar."
                    : "Revisa los " + errores.length + " campos señalados para continuar.";

                if (errores[0].el) {
                    errores[0].el.focus();
                }
                return;
            }

            var nombre = campos.nombre.value.trim();
            var correo = campos.correo.value.trim();

            formulario.reset();
            mostrarDatos(nombre, correo);
        });

        // Limpia el error de un campo en cuanto el usuario lo corrige.
        formulario.addEventListener("input", function (event) {
            var objetivo = event.target;
            var nombreCampo = objetivo.name === "comida" ? "comida" : objetivo.id;
            if (nombreCampo) {
                limpiarError(nombreCampo, objetivo.name === "comida" ? null : objetivo);
            }
            if (mensajeForm.classList.contains("form-mensaje-error") && !formulario.querySelector('[aria-invalid="true"]') && !errorDe("comida").textContent) {
                mensajeForm.textContent = "";
                mensajeForm.className = "form-mensaje";
            }
        });
    }

    /* ---------- Menú móvil ---------- */
    var toggleMenu = document.querySelector(".menu-toggle");
    var menuPrincipal = document.getElementById("menu-principal");
    var textoToggle = toggleMenu ? toggleMenu.querySelector(".menu-toggle-texto") : null;

    function aplicarMenu(abierto) {
        if (!toggleMenu || !menuPrincipal) {
            return;
        }
        toggleMenu.setAttribute("aria-expanded", abierto ? "true" : "false");
        menuPrincipal.classList.toggle("is-open", abierto);
        if (textoToggle) {
            textoToggle.textContent = abierto ? "Cerrar menú" : "Abrir menú";
        }
    }

    if (toggleMenu && menuPrincipal) {
        toggleMenu.addEventListener("click", function () {
            var abierto = toggleMenu.getAttribute("aria-expanded") !== "true";
            aplicarMenu(abierto);
            if (abierto) {
                var primero = menuPrincipal.querySelector("a");
                if (primero) {
                    primero.focus();
                }
            }
        });

        menuPrincipal.addEventListener("click", function (event) {
            if (event.target.closest("a")) {
                aplicarMenu(false);
            }
        });

        document.addEventListener("click", function (event) {
            if (toggleMenu.getAttribute("aria-expanded") !== "true") {
                return;
            }
            if (toggleMenu.contains(event.target) || menuPrincipal.contains(event.target)) {
                return;
            }
            aplicarMenu(false);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && toggleMenu.getAttribute("aria-expanded") === "true") {
                aplicarMenu(false);
                toggleMenu.focus();
            }
        });

        var vistaEscritorio = window.matchMedia("(min-width: 800px)");
        function cerrarSiEscritorio(evento) {
            if (evento.matches) {
                aplicarMenu(false);
            }
        }
        if (vistaEscritorio.addEventListener) {
            vistaEscritorio.addEventListener("change", cerrarSiEscritorio);
        }
    }

    /* ---------- Resaltado de sección activa en el menú ---------- */
    var enlacesMenu = Array.prototype.slice.call(document.querySelectorAll("a[data-seccion]"));
    var secciones = enlacesMenu
        .map(function (enlace) { return document.querySelector(enlace.getAttribute("href")); })
        .filter(Boolean);

    if ("IntersectionObserver" in window && secciones.length) {
        var observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (!entrada.isIntersecting) {
                    return;
                }
                enlacesMenu.forEach(function (enlace) {
                    var activo = enlace.getAttribute("href") === "#" + entrada.target.id;
                    if (activo) {
                        enlace.setAttribute("aria-current", "true");
                    } else {
                        enlace.removeAttribute("aria-current");
                    }
                });
            });
        }, { rootMargin: "-40% 0px -55% 0px" });

        secciones.forEach(function (seccion) { observador.observe(seccion); });
    }

    bienvenida();
})();
