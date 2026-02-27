//ejercicio 1: cafe con leche
let cafe = parseInt(prompt("quiere cafe frio o caliente"));
//ingreso de datos
console.log("traer una taza");

//agregamos el agua
console.log("traer agua")
//agregar leche
console.log("traer la leche")
//traer el cafe
console.log("traer cafe")
//realizar la operacion
console.log("mezclar el cafe con la leche")
//mostrar el resultado
console.log("cafe listo")

//ejercicio 2: saludo al usuario
let nombre = prompt("¿cual es tu nombre?");
//mostrar resultado
console.log("Hola" + nombre);

//ejercicio 3: area de un rectangulo
let base = parseFloat(prompt("ingrese la base"));
let altura = parseFloat(prompt("ingrese la altura"));
let area = base * altura;
console.log("el area del rectangulo es:" + area);

//ejercicio 4: promedio de tres notas
let nota1 = parseFloat(prompt("ingresa la nota 1"));
let nota2 = parseFloat(prompt("ingresa la nota 2"));
let mota3 = parseFloat(prompt("ingrese la nota 3"));
let promedio = (nota1 + nota2 + nota3) / 3;
console.log("el promedio es: " + promedio.toFixed(2) );