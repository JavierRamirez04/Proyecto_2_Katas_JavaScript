# Proyecto 2: Katas JavaScript

Ejercicios de JavaScript del bloque de **Máster · The Power**: básicos y avanzados, DOM y ES6+ con asincronía.

## Estructura

```
proyecto-2-katas-javascript/
├── basicos-y-avanzados/      # Ejercicios 1 al 42 (se ejecutan con Node)
│   ├── 01-variables-y-operadores.js        (1-3)
│   ├── 02-arrays-condicionales-bucles.js   (4-6)
│   ├── 03-funciones-basicas.js             (7-14)
│   ├── 04-bucles-con-arrays-y-objetos.js   (15-31)
│   ├── 05-funciones-con-objetos.js         (32-36)
│   ├── 06-recorridos-anidados.js           (37-39)
│   └── 07-funciones-utiles.js              (40-42)
├── dom/                      # Cada ejercicio con su index.html + index.js
│   ├── ejercicio-1-querySelector/
│   ├── ejercicio-2-crear-y-eliminar-nodos/
│   ├── ejercicio-3-listas-y-botones/
│   ├── ejercicio-4-eventos/
│   └── ejercicio-5-albums/
├── es6-y-asincronia/
│   ├── 01-destructuring.js ... 04-filter.js, 06-reduce.js, 07-filter-y-reduce.js
│   ├── 05-filtrar-streamers-input/   (HTML + JS)
│   ├── 08-api-got/                   (HTML + JS, API Game of Thrones)
│   └── 09-api-pokemon/               (HTML + JS, PokeAPI)
└── README.md
```

## Cómo ejecutarlo

- **Archivos `.js` sueltos** (básicos y ES6+): `node nombre-del-archivo.js` y se ve el resultado en la terminal.
- **Carpetas con `index.html`**: abrir el `index.html` en el navegador (para los ejercicios con consola, pulsar F12).
  Los de API (GOT y Pokémon) necesitan conexión a internet.
