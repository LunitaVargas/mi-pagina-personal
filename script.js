
const formulario = document.getElementById("formAmigos");
const listaAmigos = document.getElementById("listaAmigos");
const contadorAmigos = document.getElementById("contadorAmigos");
const mensaje = document.getElementById("mensaje");

let amigos = JSON.parse(localStorage.getItem("misAmigos")) || [];

// Guardar los amigos en el almacenamiento del navegador
function guardarDatos() {
    localStorage.setItem("misAmigos", JSON.stringify(amigos));
}

// Mostrar mensajes
function mostrarMensaje(texto, tipo) {

    mensaje.textContent = texto;

    mensaje.className = tipo === "error"
        ? "mt-5 text-center font-semibold text-red-600"
        : "mt-5 text-center font-semibold text-green-600";

    setTimeout(function() {
        mensaje.textContent = "";
        mensaje.className = "mt-5 text-center font-semibold";
    }, 3000);
}

// Crear y mostrar las tarjetas de amigos
function mostrarAmigos() {

    listaAmigos.innerHTML = "";

    contadorAmigos.textContent = amigos.length;

    // Mostrar mensaje cuando no hay amigos
    if (amigos.length === 0) {

        listaAmigos.innerHTML = `
            <div class="col-span-full text-center py-10 px-4 rounded-2xl bg-purple-50 border border-dashed border-purple-200">

                <span class="text-5xl">💌</span>

                <p class="font-semibold text-purple-900 mt-4">
                    Aún no has agregado amigos.
                </p>

                <small class="text-gray-500">
                    ¡Anímate a registrar el primero!
                </small>

            </div>
        `;

        return;
    }

    // Recorrer la lista de amigos
    amigos.forEach(function(amigo, indice) {

        // Crear tarjeta
        const tarjeta = document.createElement("div");

        tarjeta.className = "flex flex-col sm:flex-row items-center gap-4 p-5 rounded-2xl bg-purple-50 border border-purple-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-300";

        // Crear avatar con iniciales
        const avatar = document.createElement("div");

        avatar.className = "w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-400 text-white text-xl font-bold shadow-md flex-shrink-0";

        avatar.textContent =
            amigo.nombre.charAt(0).toUpperCase() +
            amigo.apellido.charAt(0).toUpperCase();

        // Crear información
        const informacion = document.createElement("div");

        informacion.className = "flex-1 text-center sm:text-left min-w-0";

        const nombreCompleto = document.createElement("h3");

        nombreCompleto.className = "font-bold text-purple-900 text-lg break-words";

        nombreCompleto.textContent =
            amigo.nombre + " " + amigo.apellido;

        const correo = document.createElement("p");

        correo.className = "text-sm text-gray-600 break-all mt-1";

        correo.textContent = amigo.email;

        informacion.appendChild(nombreCompleto);
        informacion.appendChild(correo);

        // Crear botón eliminar
        const botonEliminar = document.createElement("button");

        botonEliminar.className = "px-4 py-2 rounded-xl bg-pink-100 text-pink-700 font-semibold text-sm hover:bg-pink-200 transition duration-300";

        botonEliminar.textContent = "🗑️ Eliminar";

        botonEliminar.addEventListener("click", function() {
            eliminarAmigo(indice);
        });

        // Agregar elementos a la tarjeta
        tarjeta.appendChild(avatar);
        tarjeta.appendChild(informacion);
        tarjeta.appendChild(botonEliminar);

        // Agregar tarjeta a la lista
        listaAmigos.appendChild(tarjeta);
    });
}

// Agregar amigo
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const email = document.getElementById("email").value.trim();

    // Verificar si el correo ya está registrado
    const correoExiste = amigos.some(function(amigo) {
        return amigo.email.toLowerCase() === email.toLowerCase();
    });

    if (correoExiste) {
        mostrarMensaje("Este correo ya está registrado.", "error");
        return;
    }

    // Crear objeto del amigo
    const nuevoAmigo = {
        nombre: nombre,
        apellido: apellido,
        email: email
    };

    // Agregarlo al arreglo
    amigos.push(nuevoAmigo);

    // Guardar y actualizar
    guardarDatos();
    mostrarAmigos();

    // Limpiar formulario
    formulario.reset();

    mostrarMensaje("¡Tu amigo se agregó correctamente! 💜", "exito");
});

// Eliminar amigo
function eliminarAmigo(indice) {

    amigos.splice(indice, 1);

    guardarDatos();
    mostrarAmigos();

    mostrarMensaje("Amigo eliminado correctamente.", "exito");
}

// Mostrar amigos al abrir la página
mostrarAmigos();
