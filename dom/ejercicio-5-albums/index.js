// DOM · Ejercicio 5 · Lista de álbumes creada dinámicamente
const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

const lista = document.querySelector("#lista-albums");

for (const album of albums) {
  const li = document.createElement("li");
  li.textContent = album;
  lista.appendChild(li);
}
