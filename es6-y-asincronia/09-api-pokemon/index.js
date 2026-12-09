// ES6+ · Ejercicio 9 · Pokémon aleatorio de la primera generación (1-151)
// Documentación: https://pokeapi.co/
const imagen = document.querySelector(".random-image");

async function mostrarPokemonAleatorio() {
  try {
    // Número aleatorio entre 1 y 151
    const id = Math.floor(Math.random() * 151) + 1;

    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`);
    }
    const pokemon = await respuesta.json();

    // Un Pokémon tiene muchas imágenes dentro de "sprites".
    // Usamos la ilustración oficial; si no existiera, la imagen pequeña por defecto.
    imagen.src =
      pokemon.sprites.other["official-artwork"].front_default ?? pokemon.sprites.front_default;
    imagen.alt = pokemon.name;
  } catch (error) {
    console.error("No se pudo cargar el Pokémon:", error);
  }
}

mostrarPokemonAleatorio();
