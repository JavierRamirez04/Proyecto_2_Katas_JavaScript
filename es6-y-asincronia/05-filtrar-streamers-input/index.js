// ES6+ · Ejercicio 5 · Filtrar streamers según lo que se escribe en el input
const streamers = [
  { name: "Rubius", age: 32, gameMorePlayed: "Minecraft" },
  { name: "Ibai", age: 25, gameMorePlayed: "League of Legends" },
  { name: "Reven", age: 43, gameMorePlayed: "League of Legends" },
  { name: "AuronPlay", age: 33, gameMorePlayed: "Among Us" },
];

const input = document.querySelector('[data-function="toFilterStreamers"]');

input.addEventListener("input", () => {
  const texto = input.value.toLowerCase();
  // Pasamos a minúsculas ambos lados para que "i" encuentre también "Ibai" (con I mayúscula)
  const resultado = streamers.filter((s) => s.name.toLowerCase().includes(texto));
  console.log(resultado);
});
