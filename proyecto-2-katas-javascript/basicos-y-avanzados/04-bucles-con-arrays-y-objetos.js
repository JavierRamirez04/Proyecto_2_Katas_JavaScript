// ============================================================
// BÁSICOS Y AVANZADOS · Ejercicios 15 al 31
// Bucles for, for...of, for...in sobre arrays y objetos
// ============================================================

// ---------- Ejercicio 15: includes ----------
console.log("--- Ejercicio 15 ---");
const products = [
  "Camiseta de Metallica", "Pantalón vaquero", "Gorra de beisbol",
  "Camiseta de Basket", "Cinturón de Orín", "AC/DC Camiseta",
];
for (let i = 0; i < products.length; i++) {
  if (products[i].includes("Camiseta")) {
    console.log(products[i]);
  }
}

// ---------- Ejercicio 16: for...of ----------
console.log("--- Ejercicio 16 ---");
const placesToTravel16 = ["Japon", "Venecia", "Murcia", "Santander", "Filipinas", "Madagascar"];
for (const destino of placesToTravel16) {
  console.log(destino);
}

// ---------- Ejercicio 17: for...in ----------
console.log("--- Ejercicio 17 ---");
const alien = { name: "Xenomorph", species: "Xenomorph XX121", origin: "Unknown", weight: 180 };
for (const propiedad in alien) {
  console.log(`La propiedad ${propiedad} tiene cómo valor: ${alien[propiedad]}`);
}

// ---------- Ejercicio 18: eliminar ids 11 y 40 ----------
console.log("--- Ejercicio 18 ---");
const placesToTravel18 = [
  { id: 5, name: "Japan" },
  { id: 11, name: "Venecia" },
  { id: 23, name: "Murcia" },
  { id: 40, name: "Santander" },
  { id: 44, name: "Filipinas" },
  { id: 59, name: "Madagascar" },
];
const destinosFiltrados = [];
for (let i = 0; i < placesToTravel18.length; i++) {
  if (placesToTravel18[i].id !== 11 && placesToTravel18[i].id !== 40) {
    destinosFiltrados.push(placesToTravel18[i]);
  }
}
console.log(destinosFiltrados);

// ---------- Ejercicio 19: for...of + includes ----------
console.log("--- Ejercicio 19 ---");
const toys19 = [
  { id: 5, name: "Transformers" },
  { id: 11, name: "LEGO" },
  { id: 23, name: "Hot Wheels" },
  { id: 40, name: "Rascador de gato" },
  { id: 40, name: "FurReal Friends gato interactivo" },
  { id: 60, name: "Nerf Blaster" },
  { id: 71, name: "Sylvanian Families - Familia gato" },
];
const juguetesSinGato = [];
for (const juguete of toys19) {
  if (!juguete.name.includes("gato")) {
    juguetesSinGato.push(juguete);
  }
}
console.log(juguetesSinGato);

// ---------- Ejercicio 20: más de 15 ventas ----------
console.log("--- Ejercicio 20 ---");
const popularToys = [];
const toys20 = [
  { id: 101, name: "Super Soaker", sellCount: 15 },
  { id: 102, name: "Tamagotchi", sellCount: 22 },
  { id: 103, name: "Polly Pocket", sellCount: 8 },
  { id: 104, name: "Yo-yo", sellCount: 33 },
  { id: 105, name: "Pikachu plush toy", sellCount: 19 },
  { id: 106, name: "Rubik's Cube", sellCount: 27 },
  { id: 107, name: "Fidget Spinner", sellCount: 12 },
  { id: 108, name: "Slinky", sellCount: 5 },
  { id: 109, name: "Magic 8-Ball", sellCount: 38 },
  { id: 110, name: "Troll Doll", sellCount: 20 },
];
for (const juguete of toys20) {
  if (juguete.sellCount > 15) {
    popularToys.push(juguete);
  }
}
console.log(popularToys);

// ---------- Ejercicio 21: menores y mayores de edad ----------
console.log("--- Ejercicio 21 ---");
const users21 = [
  { name: "Tony", years: 43 },
  { name: "Peter", years: 18 },
  { name: "Natasha", years: 14 },
  { name: "Bruce", years: 32 },
  { name: "Khamala", years: 16 },
];
console.log("Usuarios menores de edad:");
for (const usuario of users21) {
  if (usuario.years < 18) console.log(usuario.name);
}
console.log("Usuarios mayores de edad:");
for (const usuario of users21) {
  if (usuario.years >= 18) console.log(usuario.name);
}

// ---------- Ejercicio 22: sustituir comidas no veganas por frutas ----------
console.log("--- Ejercicio 22 ---");
const fruits = ["Strawberry", "Banana", "Orange", "Apple"];
const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];
let indiceFruta = 0; // cada fruta se usa una sola vez -> sin duplicados
for (let i = 0; i < foodSchedule.length; i++) {
  if (!foodSchedule[i].isVegan && indiceFruta < fruits.length) {
    foodSchedule[i].name = fruits[indiceFruta];
    foodSchedule[i].isVegan = true; // las frutas son veganas
    indiceFruta++;
  }
}
console.log(foodSchedule);

// ---------- Ejercicio 23: películas por duración ----------
console.log("--- Ejercicio 23 ---");
const movies23 = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
  { name: "Spirited Away", durationInMinutes: 80 },
  { name: "The Matrix", durationInMinutes: 136 },
  { name: "Amélie", durationInMinutes: 110 },
  { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
];
const peliculasPequenas = []; // < 100 min
const peliculasMedianas = []; // de 100 a 200 min
const peliculasGrandes = []; // > 200 min
for (const pelicula of movies23) {
  if (pelicula.durationInMinutes < 100) {
    peliculasPequenas.push(pelicula);
  } else if (pelicula.durationInMinutes <= 200) {
    peliculasMedianas.push(pelicula);
  } else {
    peliculasGrandes.push(pelicula);
  }
}
console.log("Pequeñas:", peliculasPequenas);
console.log("Medianas:", peliculasMedianas);
console.log("Grandes:", peliculasGrandes);

// ---------- Ejercicio 24: personajes humanos ----------
console.log("--- Ejercicio 24 ---");
const characters = [
  { name: "Luke Skywalker", species: "Human" },
  { name: "Darth Vader", species: "Human" },
  { name: "Chewbacca", species: "Wookiee" },
  { name: "Leia Organa", species: "Human" },
  { name: "R2-D2", species: "Droid" },
  { name: "C-3PO", species: "Droid" },
  { name: "Obi-Wan Kenobi", species: "Human" },
  { name: "Yoda", species: "Unknown" },
  { name: "Han Solo", species: "Human" },
];
const humanCharacters = [];
for (const personaje of characters) {
  if (personaje.species === "Human") {
    humanCharacters.push(personaje);
  }
}
console.log(humanCharacters);

// ---------- Ejercicio 25: películas antes/después del 2000 ----------
console.log("--- Ejercicio 25 ---");
const movies25 = [
  { title: "The Matrix", releaseYear: 1999 },
  { title: "Star Wars: Episode IV - A New Hope", releaseYear: 1977 },
  { title: "Inception", releaseYear: 2010 },
  { title: "Jurassic Park", releaseYear: 1993 },
  { title: "The Shawshank Redemption", releaseYear: 1994 },
  { title: "Pulp Fiction", releaseYear: 1994 },
  { title: "Avatar", releaseYear: 2009 },
  { title: "The Dark Knight", releaseYear: 2008 },
  { title: "Fight Club", releaseYear: 1999 },
  { title: "Forrest Gump", releaseYear: 1994 },
];
let antesDel2000 = 0;
let desdeElAnio2000 = 0;
for (const pelicula of movies25) {
  if (pelicula.releaseYear < 2000) {
    antesDel2000++;
  } else {
    desdeElAnio2000++;
  }
}
console.log("Antes del 2000:", antesDel2000); // 7
console.log("Posteriores:", desdeElAnio2000); // 3

// ---------- Ejercicio 26: playlist de rock de más de 5 minutos ----------
console.log("--- Ejercicio 26 ---");
const songs = [
  { title: "Bohemian Rhapsody", genre: "Rock", duration: 5.55 },
  { title: "Stairway to Heaven", genre: "Rock", duration: 7.58 },
  { title: "Billie Jean", genre: "Pop", duration: 4.54 },
  { title: "Hotel California", genre: "Rock", duration: 6.31 },
  { title: "Sweet Child o Mine", genre: "Rock", duration: 5.56 },
  { title: "Smells Like Teen Spirit", genre: "Rock", duration: 5.01 },
  { title: "Comfortably Numb", genre: "Rock", duration: 6.23 },
  { title: "Wish You Were Here", genre: "Rock", duration: 5.34 },
  { title: "Black Dog", genre: "Rock", duration: 4.54 },
  { title: "Thunderstruck", genre: "Rock", duration: 4.52 },
  { title: "Crazy Love", genre: "Pop", duration: 3.52 },
];
const rockPlaylist = [];
for (const cancion of songs) {
  if (cancion.genre === "Rock" && cancion.duration > 5) {
    rockPlaylist.push(cancion);
  }
}
console.log(rockPlaylist);

// ---------- Ejercicio 27: serie más antigua ----------
console.log("--- Ejercicio 27 ---");
const cartoons = [
  { name: "Bugs Bunny", debut: 1938 },
  { name: "SpongeBob SquarePants", debut: 1999 },
  { name: "Tom and Jerry", debut: 1940 },
  { name: "Mickey Mouse", debut: 1928 },
  { name: "Scooby-Doo", debut: 1969 },
  { name: "The Flintstones", debut: 1960 },
  { name: "Batman: The Animated Series", debut: 1992 },
  { name: "The Simpsons", debut: 1989 },
  { name: "Pokémon", debut: 1997 },
  { name: "Dexter's Laboratory", debut: 1996 },
];
let masAntigua = cartoons[0];
for (const dibujo of cartoons) {
  if (dibujo.debut < masAntigua.debut) {
    masAntigua = dibujo;
  }
}
const nombreMasAntigua = masAntigua.name;
console.log(nombreMasAntigua); // Mickey Mouse

// ---------- Ejercicio 28: duración total de álbumes de rock ----------
console.log("--- Ejercicio 28 ---");
const albums = [
  { title: "Led Zeppelin IV", genre: "Rock", duration: 42.19 },
  { title: "The Dark Side of the Moon", genre: "Rock", duration: 42.49 },
  { title: "Back in Black", genre: "Rock", duration: 42.11 },
  { title: "Hotel California", genre: "Rock", duration: 43.08 },
  { title: "Abbey Road", genre: "Rock", duration: 47.23 },
  { title: "Thriller", genre: "Pop", duration: 42.19 },
  { title: "A Night at the Opera", genre: "Rock", duration: 43.08 },
  { title: "The Wall", genre: "Rock", duration: 81.0 },
  { title: "Born to Run", genre: "Rock", duration: 39.26 },
  { title: "The Joshua Tree", genre: "Rock", duration: 50.11 },
];
let duracionTotalRock = 0;
for (const album of albums) {
  if (album.genre === "Rock") {
    duracionTotalRock += album.duration;
  }
}
// toFixed evita decimales raros de los números en coma flotante (0.1 + 0.2 ...)
console.log("Duración total del rock:", duracionTotalRock.toFixed(2));

// ---------- Ejercicio 29: películas de Star Wars por década ----------
console.log("--- Ejercicio 29 ---");
const starWarsMovies = [
  { title: "A New Hope", releaseYear: 1977 },
  { title: "The Empire Strikes Back", releaseYear: 1980 },
  { title: "Return of the Jedi", releaseYear: 1983 },
  { title: "The Phantom Menace", releaseYear: 1999 },
  { title: "Attack of the Clones", releaseYear: 2002 },
  { title: "Revenge of the Sith", releaseYear: 2005 },
  { title: "The Force Awakens", releaseYear: 2015 },
  { title: "The Last Jedi", releaseYear: 2017 },
  { title: "The Rise of Skywalker", releaseYear: 2019 },
  { title: "Rogue One", releaseYear: 2016 },
  { title: "Solo", releaseYear: 2018 },
];
const peliculasPorDecada = {};
for (const pelicula of starWarsMovies) {
  const decada = Math.floor(pelicula.releaseYear / 10) * 10; // 1977 -> 1970
  const clave = `${decada}s`;
  if (!peliculasPorDecada[clave]) {
    peliculasPorDecada[clave] = []; // primera película de esa década: creamos el array
  }
  peliculasPorDecada[clave].push(pelicula);
}
console.log(peliculasPorDecada);

// ---------- Ejercicio 30: canciones por género ----------
console.log("--- Ejercicio 30 ---");
const tracks = [
  { title: "Enter Sandman", genre: "Metal" },
  { title: "Back in Black", genre: "Rock" },
  { title: "Bohemian Rhapsody", genre: "Rock" },
  { title: "Blinding Lights", genre: "Pop" },
  { title: "Old Town Road", genre: "Country" },
  { title: "Smells Like Teen Spirit", genre: "Grunge" },
  { title: "Bad Guy", genre: "Pop" },
  { title: "Thunderstruck", genre: "Rock" },
  { title: "Hotel California", genre: "Rock" },
  { title: "Stairway to Heaven", genre: "Rock" },
];
const cancionesPorGenero = {};
for (const cancion of tracks) {
  if (!cancionesPorGenero[cancion.genre]) {
    cancionesPorGenero[cancion.genre] = [];
  }
  cancionesPorGenero[cancion.genre].push(cancion.title);
}
console.log(cancionesPorGenero);

// ---------- Ejercicio 31: artistas e influencias (bucles anidados) ----------
console.log("--- Ejercicio 31 ---");
const artists = [
  { name: "Kurt Cobain", influences: ["The Beatles", "Pixies", "Lead Belly"] },
  { name: "David Bowie", influences: ["Little Richard", "Chuck Berry", "The Velvet Underground"] },
  { name: "Eddie Vedder", influences: ["The Who", "Neil Young", "Jim Morrison"] },
  { name: "Freddie Mercury", influences: ["Liza Minnelli", "Jimi Hendrix", "Aretha Franklin"] },
  { name: "John Lennon", influences: ["Elvis Presley", "Chuck Berry", "Buddy Holly"] },
];
for (const artista of artists) {
  for (const influencia of artista.influences) {
    console.log(`${artista.name} <- ${influencia}`);
  }
}
