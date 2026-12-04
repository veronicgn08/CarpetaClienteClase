let seccionFinal = document.getElementsByClassName('seccion');
console.log(seccionFinal);

let seccionFinalBotones = seccionFinal.children;
console.log(seccionFinalBotones);

let listaTareas = document.querySelectorAll('.tarea');
console.log(listaTareas);
let ultimaTarea = listaTareas[3];
console.log(ultimaTarea);


let manzana = document.getElementById('manzana');
console.log(manzana);

let manzanaPrecio = document.querySelector('#manzana .precio');
console.log(manzanaPrecio);

let formularioCheck = document.querySelector('[type="checkbox"]');
console.log(formularioCheck);

let formulario = document.getElementById('formulario');
console.log(formulario);

let formulario2 = document.getElementById('email');
console.log(formulario2);

let hijoFormulario = formulario.children;
console.log(hijoFormulario);


let inputs = document.getElementsByTagName('input');
console.log(inputs);

let email = document.querySelector('#formulario #email');
console.log(email);

let label = document.querySelectorAll('label');
label[2].textContent = "Esto no mola";
label[0].textContent = "Nombre Completo";
console.log(label[2]);


let seccion = document.querySelector('.seccion3');
console.log(seccion.lastElementChild);
seccion3.lastElementChild.textContent = "Boton 3  nuevo";
