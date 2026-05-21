//*Crea un programa que reciba dos argumentos y me genere el numero aleatorio entre esos dos valores, si no me pasan los argumentos entonces por defecto usare el valor del 1 al 100

const argumentos = process.argv;

const args = argumentos.slice(2); //Aqui mostramos lo que carga el usuario, no va a mostrar la posicion 0 y la 1

console.log(argumentos);
console.log(args);

let min = 1;

let max = 100;

if (args.length === 2) {
  const minParse = parseInt(args[0]);
  const maxParse = parseInt(args[1]);
  if (!isNaN(minParse && !isNaN(maxParse) && minParse < maxParse)) {
    min = minParse;
    max = maxParse;
  } else {
    console.log(
      "Rango invalido. Usaremos los datos por defecto => min = 1 y max = 100",
    );
  }
}

const aleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(`El número aleatorio entre ${min} y ${max} es: ${aleatorio}`);

//!El objeto process nos devuelve un array, donde en la primera posicion me muestra donde se esta corriendo node y en la segunda posicion me muestra donde se esta ejecutando la funcion que hice.
