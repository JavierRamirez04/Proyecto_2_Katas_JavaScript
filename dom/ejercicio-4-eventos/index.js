// DOM · Ejercicio 4 · Eventos (abre la consola con F12)

// 4.1 Click en el botón -> console.log con la información del evento
const boton = document.querySelector("#btnToClick");
boton.addEventListener("click", (evento) => {
  console.log("Info del evento click:", evento);
});

// 4.2 Evento 'focus' -> console.log con el valor del input
const inputFocus = document.querySelector(".focus");
inputFocus.addEventListener("focus", () => {
  console.log("Focus. Valor del input:", inputFocus.value);
});

// 4.3 Evento 'input' -> console.log con el valor del input cada vez que se escribe
const inputValue = document.querySelector(".value");
inputValue.addEventListener("input", () => {
  console.log("Input. Valor:", inputValue.value);
});
