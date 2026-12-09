// ES6+ · Ejercicio 1 · Destructuring
console.log("--- 1.1 ---");
const game = { title: "The Last of Us 2", gender: ["action", "zombie", "survival"], year: 2020 };
const { title, gender, year } = game; // las variables toman el nombre de las propiedades
console.log(title, gender, year);

console.log("--- 1.2 ---");
const fruits = ["Banana", "Strawberry", "Orange"];
const [fruit1, fruit2, fruit3] = fruits;
console.log(fruit1, fruit2, fruit3);

console.log("--- 1.3 ---");
const animalFunction = () => {
  return { name: "Bengal Tiger", race: "Tiger" };
};
const { name, race } = animalFunction(); // destructuring directamente sobre lo que devuelve la función
console.log(name, race);

console.log("--- 1.4 ---");
const car = { name: "Mazda 6", itv: [2015, 2011, 2020] };
// Renombramos name -> carName porque "name" ya la declaramos en el 1.3
const { name: carName, itv } = car;
const [year1, year2, year3] = itv;
console.log(carName, itv, year1, year2, year3);
