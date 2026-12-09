// ============================================================
// BÁSICOS Y AVANZADOS · Ejercicios 32 al 36
// Funciones que trabajan con arrays de objetos
// ============================================================

// ---------- Ejercicio 32: miembro más antiguo de los X-Men ----------
const xMen = [
  { name: "Wolverine", year: 1974 },
  { name: "Cyclops", year: 1963 },
  { name: "Storm", year: 1975 },
  { name: "Phoenix", year: 1963 },
  { name: "Beast", year: 1963 },
  { name: "Gambit", year: 1990 },
  { name: "Nightcrawler", year: 1975 },
  { name: "Magneto", year: 1963 },
  { name: "Professor X", year: 1963 },
  { name: "Mystique", year: 1978 },
];

function findOldestXMen(xMen) {
  let masAntiguo = xMen[0];
  for (const miembro of xMen) {
    if (miembro.year < masAntiguo.year) {
      masAntiguo = miembro;
    }
  }
  return masAntiguo;
}
console.log("--- Ejercicio 32 ---");
console.log(findOldestXMen(xMen)); // Cyclops (primero entre los de 1963)

// ---------- Ejercicio 33: capital de un país ----------
const capitals = {
  Spain: "Madrid", France: "Paris", Italy: "Rome", Germany: "Berlin",
  Portugal: "Lisbon", Poland: "Warsaw", Greece: "Athens",
  Austria: "Vienna", Hungary: "Budapest", Ireland: "Dublin",
};

function getCapital(country) {
  if (capitals[country]) {
    return capitals[country];
  }
  return `No tengo la capital de "${country}" en mi lista.`;
}
console.log("--- Ejercicio 33 ---");
console.log(getCapital("Spain")); // Madrid
console.log(getCapital("Japan")); // mensaje de "no encontrado"

// ---------- Ejercicio 34: duración media de películas ----------
const movies34 = [
  { title: "Inception", duration: 148 },
  { title: "The Dark Knight", duration: 152 },
  { title: "Interstellar", duration: 169 },
  { title: "Dunkirk", duration: 106 },
  { title: "The Prestige", duration: 130 },
  { title: "Memento", duration: 113 },
  { title: "Batman Begins", duration: 140 },
  { title: "The Dark Knight Rises", duration: 164 },
  { title: "Tenet", duration: 150 },
  { title: "Insomnia", duration: 118 },
];

function averageMovieDuration(movies) {
  let total = 0;
  for (const pelicula of movies) {
    total += pelicula.duration;
  }
  return total / movies.length;
}
console.log("--- Ejercicio 34 ---");
console.log(averageMovieDuration(movies34)); // 139

// ---------- Ejercicio 35: buscar mutante por poder ----------
const mutants = [
  { name: "Wolverine", power: "regeneration" },
  { name: "Magneto", power: "magnetism" },
  { name: "Professor X", power: "telepathy" },
  { name: "Jean Grey", power: "telekinesis" },
  { name: "Rogue", power: "power absorption" },
  { name: "Storm", power: "weather manipulation" },
  { name: "Mystique", power: "shape-shifting" },
  { name: "Beast", power: "superhuman strength" },
  { name: "Colossus", power: "steel skin" },
  { name: "Nightcrawler", power: "teleportation" },
];

function findMutantByPower(mutants, power) {
  const encontrados = [];
  for (const mutante of mutants) {
    if (mutante.power === power) {
      encontrados.push(mutante.name); // así gestionamos varios mutantes con el mismo poder
    }
  }
  if (encontrados.length === 0) {
    return `Ningún mutante tiene el poder "${power}".`;
  }
  return `Poder "${power}" encontrado en: ${encontrados.join(", ")}.`;
}
console.log("--- Ejercicio 35 ---");
console.log(findMutantByPower(mutants, "telepathy"));
console.log(findMutantByPower(mutants, "flight"));

// ---------- Ejercicio 36: edad actual de actores ----------
const actors = [
  { name: "Leonardo DiCaprio", born: 1974 },
  { name: "Tom Hanks", born: 1956 },
  { name: "Meryl Streep", born: 1949 },
  { name: "Brad Pitt", born: 1963 },
  { name: "Johnny Depp", born: 1963 },
  { name: "Scarlett Johansson", born: 1984 },
  { name: "Jennifer Lawrence", born: 1990 },
  { name: "Denzel Washington", born: 1954 },
  { name: "Morgan Freeman", born: 1937 },
  { name: "Cate Blanchett", born: 1969 },
];

function calculateActorsAges(actors) {
  const anioActual = new Date().getFullYear(); // así el resultado siempre está al día
  const resultado = [];
  for (const actor of actors) {
    resultado.push({ name: actor.name, age: anioActual - actor.born });
  }
  return resultado;
}
console.log("--- Ejercicio 36 ---");
console.log(calculateActorsAges(actors));
