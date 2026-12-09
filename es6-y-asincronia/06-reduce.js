// ES6+ · Ejercicio 6 · reduce()
const exams = [
  { name: "Yuyu Cabeza Crack", score: 5 },
  { name: "Maria Aranda Jimenez", score: 1 },
  { name: "Cristóbal Martínez Lorenzo", score: 6 },
  { name: "Mercedez Regrera Brito", score: 7 },
  { name: "Pamela Anderson", score: 3 },
  { name: "Enrique Perez Lij", score: 6 },
  { name: "Pedro Benitez Pacheco", score: 8 },
  { name: "Ayumi Hamasaki", score: 4 },
  { name: "Robert Kiyosaki", score: 2 },
  { name: "Keanu Reeves", score: 10 },
];

console.log("--- 6.1 suma de todas las notas ---");
const sumaTotal = exams.reduce((acumulado, examen) => acumulado + examen.score, 0);
console.log(sumaTotal); // 52

console.log("--- 6.2 suma de las notas de los aprobados (>= 5) ---");
const sumaAprobados = exams.reduce(
  (acumulado, examen) => (examen.score >= 5 ? acumulado + examen.score : acumulado),
  0
);
console.log(sumaAprobados); // 42

console.log("--- 6.3 media de todas las notas ---");
const media = exams.reduce((acumulado, examen) => acumulado + examen.score, 0) / exams.length;
console.log(media); // 5.2
