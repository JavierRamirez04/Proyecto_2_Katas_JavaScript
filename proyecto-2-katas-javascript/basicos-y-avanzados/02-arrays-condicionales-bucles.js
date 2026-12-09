// ============================================================
// BÁSICOS Y AVANZADOS · Ejercicios 4, 5 y 6
// Arrays, condicionales y bucles for
// ============================================================

// ---------- Ejercicio 4 ----------
console.log("--- Ejercicio 4 ---");
const aldeanos = ["Fibrilio", "Narciso", "Vacarena", "Tendo", "Nendo"];

// 4.1 Sacar a "Tendo" atacando su posición (índice 3)
console.log("4.1:", aldeanos[3]);

// 4.2 Añadir "Cervasio" al final
aldeanos.push("Cervasio");
console.log("4.2:", aldeanos);

// 4.3 Cambiar el primer elemento por "Bambina"
aldeanos[0] = "Bambina";
console.log("4.3:", aldeanos);

// 4.4 Darle la vuelta al array
aldeanos.reverse();
console.log("4.4:", aldeanos);

// 4.5 Cambiar "Narciso" por "Canela" usando un método de array (indexOf + splice)
const posicionNarciso = aldeanos.indexOf("Narciso");
aldeanos.splice(posicionNarciso, 1, "Canela");
console.log("4.5:", aldeanos);

// 4.6 Último elemento sin escribir la posición explícita
console.log("4.6:", aldeanos[aldeanos.length - 1]);

// ---------- Ejercicio 5 ----------
console.log("--- Ejercicio 5 ---");
const number1 = 10;
const number2 = 20;
const number3 = 2;

// ejemplo
if (number1 === 10) {
  console.log("number1 es estrictamente igual a 10");
}

if (number2 / number1 === 2) {
  console.log("number2 dividido entre number1 es igual a 2");
}

if (number1 !== number2) {
  console.log("number1 es estrictamente distinto a number2");
}

if (number3 != number1) {
  console.log("number3 es distinto number1");
}

if (number3 * 5 == number1) {
  console.log("number3 por 5 es igual a number1");
}

if (number3 * 5 === number1 && number1 * 2 === number2) {
  console.log("number3 por 5 es igual a number1 Y number1 por 2 es igual a number2");
}

if (number2 / 2 === number1 || number1 / 5 === number3) {
  console.log("number2 entre 2 es igual a number1 O number1 entre 5 es igual a number3");
}

// ---------- Ejercicio 6 ----------
console.log("--- Ejercicio 6 ---");

// 6.1 for de 0 a 9
for (let i = 0; i < 10; i++) {
  console.log("6.1:", i);
}

// 6.2 solo los pares
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    console.log("6.2:", i);
  }
}

// 6.3 contar ovejas: 10 vueltas, la décima dice "Dormido!"
for (let i = 1; i <= 10; i++) {
  if (i === 10) {
    console.log("Dormido!");
  } else {
    console.log("Intentando dormir 🐑");
  }
}
