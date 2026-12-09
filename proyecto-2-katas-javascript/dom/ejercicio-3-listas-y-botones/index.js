// DOM · Ejercicio 3 · Listas, tarjetas y botones para eliminar

// 3.1 Lista ul > li con los países
const countries = ["Japón", "Nicaragua", "Suiza", "Australia", "Venezuela"];
const ulPaises = document.createElement("ul");
for (const pais of countries) {
  const li = document.createElement("li");
  li.textContent = pais;
  ulPaises.appendChild(li);
}
document.body.appendChild(ulPaises);

// 3.2 Eliminar el elemento con la clase .fn-remove-me
document.querySelector(".fn-remove-me").remove();

// 3.3 Lista ul > li con los coches dentro del div [data-function="printHere"]
const cars = ["Mazda 6", "Ford fiesta", "Audi A4", "Toyota corola"];
const divImprimir = document.querySelector('[data-function="printHere"]');
const ulCoches = document.createElement("ul");
for (const coche of cars) {
  const li = document.createElement("li");
  li.textContent = coche;
  ulCoches.appendChild(li);
}
divImprimir.appendChild(ulCoches);

// 3.4 Serie de divs, cada uno con un h4 (título) y un img (imagen)
const countriesConImagen = [
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=1" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=2" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=3" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=4" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=5" },
];

const contenedorTarjetas = document.createElement("div");
contenedorTarjetas.id = "tarjetas";
document.body.appendChild(contenedorTarjetas);

for (const pais of countriesConImagen) {
  const tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta");

  const titulo = document.createElement("h4");
  titulo.textContent = pais.title;

  const imagen = document.createElement("img");
  imagen.src = pais.imgUrl;
  imagen.alt = pais.title;

  // 3.6 Botón en cada tarjeta que elimina ESA tarjeta
  const botonEliminar = document.createElement("button");
  botonEliminar.textContent = "Eliminar";
  botonEliminar.addEventListener("click", () => {
    tarjeta.remove();
  });

  tarjeta.append(titulo, imagen, botonEliminar);
  contenedorTarjetas.appendChild(tarjeta);
}

// 3.5 Botón general que elimina el último elemento de la serie de divs
const botonUltimo = document.createElement("button");
botonUltimo.textContent = "Eliminar la última tarjeta";
botonUltimo.addEventListener("click", () => {
  const ultima = contenedorTarjetas.lastElementChild;
  if (ultima) {
    ultima.remove();
  }
});
document.body.insertBefore(botonUltimo, contenedorTarjetas);
