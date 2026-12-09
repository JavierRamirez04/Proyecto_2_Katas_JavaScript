// ES6+ · Ejercicio 4 · filter()
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const streamers = [
  { name: "Rubius", age: 32, gameMorePlayed: "Minecraft" },
  { name: "Ibai", age: 25, gameMorePlayed: "League of Legends" },
  { name: "Reven", age: 43, gameMorePlayed: "League of Legends" },
  { name: "AuronPlay", age: 33, gameMorePlayed: "Among Us" },
];

console.log("--- 4.1 mayores de 18 ---");
console.log(ages.filter((age) => age > 18));

console.log("--- 4.2 pares ---");
console.log(ages.filter((age) => age % 2 === 0));

console.log("--- 4.3 juegan a League of Legends ---");
console.log(streamers.filter((s) => s.gameMorePlayed === "League of Legends"));

console.log("--- 4.4 nombre con 'u' ---");
console.log(streamers.filter((s) => s.name.includes("u")));

console.log("--- 4.5 'Legends' + MAYÚSCULAS si age > 35 ---");
const legends = streamers
  .filter((s) => s.gameMorePlayed.includes("Legends"))
  .map((s) => (s.age > 35 ? { ...s, gameMorePlayed: s.gameMorePlayed.toUpperCase() } : s));
console.log(legends);
