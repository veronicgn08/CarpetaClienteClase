let wrapper = document.getElementById('wrapper');
let a = document.createElement("a");
a.textContent = "Elemento1";

let b = document.createElement("a");
b.textContent = "Elemento2";

// AÑADIR ELEMENTOS
// wrapper.append(a); // Inserta al final del elemento como hijo
// wrapper.appendChild(a); Añade o inserta como hijo y ultimo elemento. solo puede añadir UN ELEMENTO A LA VEZ, esta bien para hacerlo de manera ordenada
wrapper.prepend(a);// inserta al principio del elemento como hijo
// wrapper.before(a); // Inserta antes del elemento a nivel ( hermano)
// wrapper.after(a); // Inserta despues del elemento a nivel (hermano)


// BORRAR ELEMENTOS
// wrapper.remove(); //borra todo el elemento
// wrapper.removeChild(wrapper.firstElementChild); // Borras hijo de wrapper
// wrapper.replaceWith(a,b); // Reemplaza el propio elemento (wrapper) con el/los elementos que le pasemos.
// wrapper.replaceChildren(a,b); // Reemplaza todos lo elementos hijos por el elemento a añadir 
// wrapper.replaceChild(b,a); //Reemplaza un elemento por el otro que le pasamos.


// insertAdjacentHTML(beforebegin/afeterBegin) = before/prepend
// insertAdjacentElement(beforeend/afterend)= append/after

// --------------PRUEBAS-----------------

let div2 = document.createElement("div");
wrapper.after(div2);

// Creo dos elementos de h2 y h3
let h2 = document.createElement("h2");
h2.textContent = "Realizando pruebas h2";
h2.setAttribute("style","text-align:center")

let h3 = document.createElement("h3");
h3.textContent = "Añadiendo h3";
h3.setAttribute("style","color:red")

div2.append(h2);
let img = document.createElement("img");
div2.appendChild(img);

img.setAttribute("alt","imagenPrueba");
div2.prepend(h3);

let title = document.querySelector(".title");
console.log(title);
// title.outerHTML = `<h2> ¡Agrega una tarea Veronica! </h2>`;
title.innerHTML = ` ¡Agrega una tarea Veronica!`;

let ol = document.createElement("ol");
div2.append(ol);
ol.setAttribute("style","background-color:red");

let li;
for (let i = 0; i < 5; i++) {
    li = document.createElement("li");
    li.textContent = "elemento1";
    li.setAttribute("class","lista");
    ol.append(li);
}
let elementoLista = document.getElementsByClassName("lista");
console.log(elementoLista);

for (let i = 3; i < elementoLista.length; i++) {
    elementoLista[i].innerHTML = "elemento2";
}

let botonNuevo = document.createElement("button");
div2.append(botonNuevo);
botonNuevo.innerHTML = `BotonNuevo`;
botonNuevo.setAttribute("style","margin:10px 50%");

li.setAttribute("class","liLista");