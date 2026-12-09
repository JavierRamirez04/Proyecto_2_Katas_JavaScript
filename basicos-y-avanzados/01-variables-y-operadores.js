// ============================================================
// BÁSICOS Y AVANZADOS · Ejercicios 1, 2 y 3
// Variables, objetos, concatenación y operadores
// ============================================================

// ---------- Ejercicio 1 ----------
console.log("--- Ejercicio 1 ---");
const miSuperheroeFavorito = "Hulk";
const numeroFavorito = 50;
const altura = 5;
const longitud = 10;
const suma = altura + longitud;

console.log(miSuperheroeFavorito, numeroFavorito, altura, longitud, suma);

// ---------- Ejercicio 2 ----------
console.log("--- Ejercicio 2 ---");

// 2.1 Luke cumple años (un const objeto NO se puede reasignar, pero sí modificar sus propiedades)
const jedi = { nombre: "Luke Skywalker", edad: 19 };
jedi.edad = 25;
console.log(jedi);

// 2.2 Presentación de Leia con concatenación
const nombre = "Leia";
const apellido = "Organa";
const edad = 20;
console.log(
  "Soy " + nombre + " " + apellido + ", tengo " + edad + " años y soy una princesa de Alderaan."
);

// 2.3 Coste total de dos sables de luz
const sable1 = { nombre: "Shoto de Yoda", precio: 1500 };
const sable2 = { nombre: "Sable de Darth Vader", precio: 2000 };
console.log("Precio total de los sables:", sable1.precio + sable2.precio);

// 2.4 Precio final de las naves
let precioBaseGlobal = 10000;
precioBaseGlobal = 25000; // nuevo valor: 25.000 créditos

const nave1 = { nombre: "Ala-X", precioBase: 50000, precioFinal: 60000 };
const nave2 = {
  nombre: "Halcón Milenario",
  precioBase: 70000,
  precioFinal: 80000,
};
nave1.precioFinal = nave1.precioBase + precioBaseGlobal;
nave2.precioFinal = nave2.precioBase + precioBaseGlobal;
console.log(nave1, nave2);

// ---------- Ejercicio 3 ----------
console.log("--- Ejercicio 3 ---");
console.log("3.1:", 10 * 5); // 50
console.log("3.2:", 10 / 2); // 5
console.log("3.3:", 15 % 9); // 6

// 3.4 o = 15 con p = 10 y j = 5  -> operador +=
let p = 10;
let j = 5;
let o = p;
o += j;
console.log("3.4: o =", o); // 15

// 3.5 i = 50 con c = 10 y m = 5  -> operador *=
let c = 10;
let m = 5;
let i = c;
i *= m;
console.log("3.5: i =", i); // 50
