// ES6+ · Ejercicio 7 · filter() + reduce()
const videogames = [
  { name: "Final Fantasy VII", genders: ["RPG"], score: 9.5 },
  { name: "Assasins Creed Valhalla", genders: ["Aventura", "RPG"], score: 4.5 },
  { name: "The Last of Us 2", genders: ["Acción", "Aventura"], score: 9.8 },
  { name: "Super Mario Bros", genders: ["Plataforma"], score: 8.5 },
  { name: "Genshin Impact", genders: ["RPG", "Aventura"], score: 7.5 },
  { name: "Legend of Zelda: Breath of the wild", genders: ["RPG"], score: 10 },
];

console.log("--- 7.1 media de los RPG ---");
const juegosRPG = videogames.filter((juego) => juego.genders.includes("RPG"));
const mediaRPG = juegosRPG.reduce((acumulado, juego) => acumulado + juego.score, 0) / juegosRPG.length;
console.log(juegosRPG.map((j) => j.name));
console.log("Media:", mediaRPG); // (9.5 + 4.5 + 7.5 + 10) / 4 = 7.875
