// ES6+ · Ejercicio 8 · API de Game of Thrones (https://thronesapi.com/)
const URL_PERSONAJES = "https://thronesapi.com/api/v2/Characters";

const select = document.querySelector("#character-list");
const imagen = document.querySelector(".character-image");

async function cargarPersonajes() {
  try {
    const respuesta = await fetch(URL_PERSONAJES);
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`);
    }
    const personajes = await respuesta.json();

    // Opción inicial vacía
    const opcionInicial = document.createElement("option");
    opcionInicial.textContent = "Elige un personaje...";
    opcionInicial.value = "";
    select.appendChild(opcionInicial);

    // Una <option> por personaje: texto = nombre completo, value = url de su imagen
    for (const personaje of personajes) {
      const opcion = document.createElement("option");
      opcion.textContent = personaje.fullName;
      opcion.value = personaje.imageUrl;
      select.appendChild(opcion);
    }
  } catch (error) {
    console.error("No se pudieron cargar los personajes:", error);
  }
}

// Al cambiar el select, mostramos la imagen del personaje elegido
select.addEventListener("change", () => {
  if (select.value) {
    imagen.src = select.value;
    imagen.alt = select.options[select.selectedIndex].text;
  } else {
    imagen.removeAttribute("src");
  }
});

cargarPersonajes();
