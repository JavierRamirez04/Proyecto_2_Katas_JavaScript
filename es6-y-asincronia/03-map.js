// ES6+ · Ejercicio 3 · map()
const users = [
  { id: 1, name: "Abel" },
  { id: 2, name: "Julia" },
  { id: 3, name: "Pedro" },
  { id: 4, name: "Amanda" },
];

console.log("--- 3.1 ---");
const nombres = users.map((user) => user.name);
console.log(nombres);

console.log("--- 3.2 ---");
const nombresAnacleto = users.map((user) =>
  user.name.startsWith("A") ? "Anacleto" : user.name
);
console.log(nombresAnacleto); // [ 'Anacleto', 'Julia', 'Pedro', 'Anacleto' ]

console.log("--- 3.3 ---");
const cities = [
  { isVisited: true, name: "Tokyo" },
  { isVisited: false, name: "Madagascar" },
  { isVisited: true, name: "Amsterdam" },
  { isVisited: false, name: "Seul" },
];
const ciudades = cities.map((city) => (city.isVisited ? `${city.name} (Visitado)` : city.name));
console.log(ciudades);
