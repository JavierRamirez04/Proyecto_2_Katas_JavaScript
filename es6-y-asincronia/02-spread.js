// ES6+ · Ejercicio 2 · Spread operator
console.log("--- 2.1 copia de array ---");
const pointsList = [32, 54, 21, 64, 75, 43];
const copiaPoints = [...pointsList];
console.log(copiaPoints, copiaPoints !== pointsList); // true -> es otro array distinto

console.log("--- 2.2 copia de objeto ---");
const toy = { name: "Bus laiyiar", date: "20-30-1995", color: "multicolor" };
const copiaToy = { ...toy };
console.log(copiaToy);

console.log("--- 2.3 unir arrays ---");
const pointsLis2 = [54, 87, 99, 65, 32];
const unidos = [...pointsList, ...pointsLis2];
console.log(unidos);

console.log("--- 2.4 unir objetos ---");
const toyUpdate = { lights: "rgb", power: ["Volar like a dragon", "MoonWalk"] };
const toyCompleto = { ...toy, ...toyUpdate };
console.log(toyCompleto);

console.log("--- 2.5 copia sin la posición 2 ---");
const colors = ["rojo", "azul", "amarillo", "verde", "naranja"];
const coloresSinAmarillo = [...colors.slice(0, 2), ...colors.slice(3)];
console.log(coloresSinAmarillo); // [ 'rojo', 'azul', 'verde', 'naranja' ]
console.log(colors); // el original no se toca
