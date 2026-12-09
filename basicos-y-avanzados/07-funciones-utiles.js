// ============================================================
// BÁSICOS Y AVANZADOS · Ejercicios 40, 41 y 42
// findArrayIndex, removeItem, rollDice y swap
// ============================================================

// ---------- Ejercicio 40 ----------
const mainCharacters = ["Luke", "Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"];

// 40.1 Devuelve la posición del texto en el array (o -1 si no está)
function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i;
    }
  }
  return -1;
}

// 40.2 Elimina un elemento apoyándose en findArrayIndex + splice
function removeItem(array, text) {
  const indice = findArrayIndex(array, text);
  if (indice !== -1) {
    array.splice(indice, 1);
  }
  return array;
}

console.log("--- Ejercicio 40 ---");
console.log(findArrayIndex(mainCharacters, "Han Solo")); // 2
console.log(findArrayIndex(mainCharacters, "Yoda")); // -1
console.log(removeItem([...mainCharacters], "Leia")); // sin "Leia"
console.log(removeItem([...mainCharacters], "Rey")); // sin "Rey"
console.log(removeItem([...mainCharacters], "Yoda")); // igual, no existe

// ---------- Ejercicio 41: dado de N caras ----------
function rollDice(sides) {
  // Math.random() da un decimal entre 0 y 1 (sin incluir el 1)
  // * sides -> entre 0 y sides; Math.floor lo redondea hacia abajo; + 1 -> entre 1 y sides
  return Math.floor(Math.random() * sides) + 1;
}
console.log("--- Ejercicio 41 ---");
console.log("Dado de 6 caras:", rollDice(6));
console.log("Dado de 20 caras:", rollDice(20));

// ---------- Ejercicio 42: intercambiar posiciones ----------
const fantasticFour = ["La antorcha humana", "Mr. Fantástico", "La mujer invisible", "La cosa"];

function swap(array, indexA, indexB) {
  const temporal = array[indexA];
  array[indexA] = array[indexB];
  array[indexB] = temporal;
  return array;
}
console.log("--- Ejercicio 42 ---");
console.log(swap([...fantasticFour], 0, 3));
console.log(swap([...fantasticFour], 1, 2));
