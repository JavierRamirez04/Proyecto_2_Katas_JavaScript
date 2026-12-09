// DOM · Ejercicio 2 · Crear, insertar y eliminar nodos

// Guardamos ANTES de insertar nada los dos primeros <div> originales,
// para el 2.8 (querySelectorAll devuelve una lista "estática" que no cambia después).
const divsOriginales = document.querySelectorAll("div");

// 2.1 Div vacío
const divVacio = document.createElement("div");
document.body.appendChild(divVacio);

// 2.2 Div que contiene un p
const divConP = document.createElement("div");
const pDentro = document.createElement("p");
pDentro.textContent = "Soy un p dentro de un div";
divConP.appendChild(pDentro);
document.body.appendChild(divConP);

// 2.3 Div con 6 p creados en un bucle
const divConSeisP = document.createElement("div");
for (let i = 1; i <= 6; i++) {
  const p = document.createElement("p");
  p.textContent = `Párrafo número ${i}`;
  divConSeisP.appendChild(p);
}
document.body.appendChild(divConSeisP);

// 2.4 p con el texto 'Soy dinámico!'
const pDinamico = document.createElement("p");
pDinamico.textContent = "Soy dinámico!";
document.body.appendChild(pDinamico);

// 2.5 Texto en el h2 con clase .fn-insert-here
document.querySelector("h2.fn-insert-here").textContent = "Wubba Lubba dub dub";

// 2.6 Lista ul > li a partir de un array
const apps = ["Facebook", "Netflix", "Instagram", "Snapchat", "Twitter"];
const ul = document.createElement("ul");
for (const app of apps) {
  const li = document.createElement("li");
  li.textContent = app;
  ul.appendChild(li);
}
document.body.appendChild(ul);

// 2.7 Eliminar todos los nodos con la clase .fn-remove-me
const paraEliminar = document.querySelectorAll(".fn-remove-me");
for (const nodo of paraEliminar) {
  nodo.remove();
}

// 2.8 Insertar un p 'Voy en medio!' entre los dos div (.after inserta justo después del elemento)
const pEnMedio = document.createElement("p");
pEnMedio.textContent = "Voy en medio!";
divsOriginales[0].after(pEnMedio);

// 2.9 Insertar un p 'Voy dentro!' dentro de todos los div con clase .fn-insert-here
const divsDondeInsertar = document.querySelectorAll("div.fn-insert-here");
for (const div of divsDondeInsertar) {
  const p = document.createElement("p");
  p.textContent = "Voy dentro!";
  div.appendChild(p);
}
