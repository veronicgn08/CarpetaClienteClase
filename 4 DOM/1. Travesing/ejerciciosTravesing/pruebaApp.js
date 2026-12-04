let cuerpo = document.body.children;
console.log(cuerpo);

let ultimoDiv = cuerpo[2];
console.log(ultimoDiv);
console.log(ultimoDiv.firstElementChild);

let h2 = ultimoDiv.firstElementChild;
h2.textContent = "¿Como esta esa persona?";

let divDentro = h2.nextElementSibling;
console.log(divDentro.children[0]);