//*Defino variable const invoco palabra reservada de node REQUIRE Y LA RUTA donde se necuentra nuestros modulos

const calculadora = require("./2-calculadora");

console.log(`Suma de números: ${calculadora.suma(5, 8)}`);
console.log(`Resta de números: ${calculadora.resta(12, 8)}`);
