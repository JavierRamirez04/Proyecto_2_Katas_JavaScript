// ============================================================
// BÁSICOS Y AVANZADOS · Ejercicios 7 al 14
// Funciones con arrays
// ============================================================

// ---------- Ejercicio 7: el número más alto ----------
function greaterNumber(numberOne, numberTwo) {
  if (numberOne > numberTwo) {
    console.log(numberOne);
    return numberOne;
  }
  console.log(numberTwo);
  return numberTwo;
}
console.log("--- Ejercicio 7 ---");
greaterNumber(4, 9); // 9
greaterNumber(12, 3); // 12

// ---------- Ejercicio 8: palabra más larga ----------
const avengers = ["Hulk", "Thor", "Iron Man", "Captain A.", "Spiderman", "Captain M."];

function findLongestWord(stringList) {
  let masLarga = stringList[0];
  for (const palabra of stringList) {
    // ">" estricto: si empatan en longitud se queda la primera
    if (palabra.length > masLarga.length) {
      masLarga = palabra;
    }
  }
  return masLarga;
}
console.log("--- Ejercicio 8 ---");
console.log(findLongestWord(avengers)); // "Captain A."

// ---------- Ejercicio 9: suma de un array ----------
const numbers = [1, 2, 3, 5, 45, 37, 58];

function sumNumbers(numberList) {
  let total = 0;
  for (const numero of numberList) {
    total += numero;
  }
  return total;
}
console.log("--- Ejercicio 9 ---");
console.log(sumNumbers(numbers)); // 151

// ---------- Ejercicio 10: promedio ----------
const numbers10 = [12, 21, 38, 5, 45, 37, 6];

function average(numberList) {
  let total = 0;
  for (const numero of numberList) {
    total += numero;
  }
  return total / numberList.length;
}
console.log("--- Ejercicio 10 ---");
console.log(average(numbers10)); // 23.43...

// ---------- Ejercicio 11: promedio mezclado ----------
const mixedElements = [6, 1, "Marvel", 1, "hamburguesa", "10", "Prometeo", 8, "Hola mundo"];

// Suma los números tal cual y, de cada string, suma su longitud.
function averageWord(list) {
  let total = 0;
  for (const elemento of list) {
    if (typeof elemento === "number") {
      total += elemento;
    } else {
      total += elemento.length; // "10" es un string -> suma 2
    }
  }
  return total;
}
console.log("--- Ejercicio 11 ---");
const totalMezclado = averageWord(mixedElements);
console.log("Suma total:", totalMezclado); // 6+1+6+1+11+2+8+8+10 = 53
console.log("Promedio:", totalMezclado / mixedElements.length);

// ---------- Ejercicio 12: valores únicos ----------
const duplicates = [
  "sushi", "pizza", "burger", "potatoe", "pasta", "ice-cream",
  "pizza", "chicken", "onion rings", "pasta", "soda",
];

function removeDuplicates(list) {
  const unicos = [];
  for (const elemento of list) {
    if (!unicos.includes(elemento)) {
      unicos.push(elemento);
    }
  }
  return unicos;
}
console.log("--- Ejercicio 12 ---");
console.log(removeDuplicates(duplicates));

// ---------- Ejercicio 13: buscador de nombres ----------
const names = [
  "Peter", "Steve", "Tony", "Natasha", "Clint", "Logan",
  "Xabier", "Bruce", "Peggy", "Jessica", "Marc",
];

// Recibe el array y el nombre a buscar. Si existe -> [true, posición]; si no -> false
function nameFinder(nameList, nameToFind) {
  const posicion = nameList.indexOf(nameToFind);
  if (posicion !== -1) {
    return [true, posicion];
  }
  return false;
}
console.log("--- Ejercicio 13 ---");
console.log(nameFinder(names, "Xabier")); // [ true, 6 ]
console.log(nameFinder(names, "Thanos")); // false

// ---------- Ejercicio 14: contador de repeticiones ----------
const words = [
  "code", "repeat", "eat", "sleep", "code", "enjoy",
  "sleep", "code", "enjoy", "sleep", "code",
];

function repeatCounter(list) {
  const conteo = {};
  for (const palabra of list) {
    if (conteo[palabra]) {
      conteo[palabra]++;
    } else {
      conteo[palabra] = 1;
    }
  }
  return conteo;
}
console.log("--- Ejercicio 14 ---");
console.log(repeatCounter(words)); // { code: 4, repeat: 1, eat: 1, sleep: 3, enjoy: 2 }
