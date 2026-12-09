// DOM · Ejercicio 1 · Abre index.html y mira la consola (F12)

// 1.1 El botón con la clase .showme
console.log("1.1:", document.querySelector(".showme"));

// 1.2 El h1 con el id #pillado
console.log("1.2:", document.querySelector("#pillado"));

// 1.3 Todos los p (querySelector solo devuelve el PRIMERO; para todos hace falta querySelectorAll)
console.log("1.3:", document.querySelectorAll("p"));

// 1.4 Todos los elementos con la clase .pokemon
console.log("1.4:", document.querySelectorAll(".pokemon"));

// 1.5 Todos los elementos con data-function="testMe"
console.log("1.5:", document.querySelectorAll('[data-function="testMe"]'));

// 1.6 El 3.er personaje con data-function="testMe" (posición 2 de la lista)
console.log("1.6:", document.querySelectorAll('[data-function="testMe"]')[2]);
// Alternativa solo con querySelector:
// document.querySelector('[data-function="testMe"]:nth-of-type(3)') no sirve aquí porque
// nth-of-type cuenta entre TODOS los span; por eso usamos querySelectorAll()[2].
