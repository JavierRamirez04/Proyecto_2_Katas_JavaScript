// ============================================================
// BÁSICOS Y AVANZADOS · Ejercicios 37, 38 y 39
// for...of y for...in con objetos anidados
// ============================================================

// ---------- Ejercicio 37: categorías sin repetir ----------
console.log("--- Ejercicio 37 ---");
const movies37 = [
  { title: "Bracula: Condemor II", duration: 192, categories: ["comedia", "aventura"] },
  { title: "Spider-Man: No Way Home", duration: 122, categories: ["aventura", "acción"] },
  { title: "The Voices", duration: 223, categories: ["comedia", "thriller"] },
  { title: "Shrek", duration: 111, categories: ["comedia", "aventura", "animación"] },
];
const categorias = [];
for (const pelicula of movies37) {
  for (const categoria of pelicula.categories) {
    if (!categorias.includes(categoria)) {
      categorias.push(categoria);
    }
  }
}
console.log(categorias); // [ 'comedia', 'aventura', 'acción', 'thriller', 'animación' ]

// Datos compartidos por los ejercicios 38 y 39
const users = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 },
    },
  },
  {
    name: "Santiago",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Laura",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 },
    },
  },
];

// ---------- Ejercicio 38: media de volumen de todos los sonidos ----------
console.log("--- Ejercicio 38 ---");
let sumaVolumenes = 0;
let totalSonidos = 0;
for (const usuario of users) {
  for (const sonido in usuario.favoritesSounds) {
    sumaVolumenes += usuario.favoritesSounds[sonido].volume;
    totalSonidos++;
  }
}
console.log("Media de volumen:", sumaVolumenes / totalSonidos); // 57.25

// ---------- Ejercicio 39: cuántas veces es favorito cada sonido ----------
console.log("--- Ejercicio 39 ---");
const vecesFavorito = {};
for (const usuario of users) {
  for (const sonido in usuario.favoritesSounds) {
    if (vecesFavorito[sonido]) {
      vecesFavorito[sonido]++;
    } else {
      vecesFavorito[sonido] = 1;
    }
  }
}
console.log(vecesFavorito); // { waves: 3, rain: 1, firecamp: 3, shower: 2, train: 2, wind: 1 }
