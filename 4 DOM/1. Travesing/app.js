// 1ª Parte
// TRAVERSING: accionde navegar por el DOM para acceder a ciertos nodos que nosotros queramos manipular, como nuestro DOM es un arbol que empieza por nodo document, toda navegacion empieza por dicho nodo.

// document
// console.log(document);
// console.log(document.documentElement);
// console.log(document.doctype);
// console.log(document.head);
// console.log(document.body);


// TIPOS DE NODOS----------------

// ELEMENTO (ETIQUETA HTML)
// TEXTO (TEXTOS)
// ATRIBUTO (ID, CLASS, HREF)
// COMENTARIO ( <!-- -->)
// OBJETO RAIZ (DOCUMENT)

// childNodes vs children
// firstchild vs firstElementChild USAR el 2
// lastChild vs lastElementChild USAR el 2
// hasChildNodes

// let cuerpo = document.body.childNodes;
// console.log(cuerpo);

// let wrapper = document.body.childNodes[9];
// console.log(wrapper);

// Para podeer ver los hijos directos de un elemento que muestre unicamente elementos del tipo elemento (etiquetas HTML)existe children

// let cuerpo2 = document.body.children; // Muestra hijos con etiquetas
// console.log(cuerpo2);

// let wrapper2 = document.body.children[1];
// console.log(wrapper2);

// let tipoElemento = document.body.firstChild;
// console.log(tipoElemento);

// let tipoElemento1 = document.body.firstElementChild;// USAR
// console.log(tipoElemento1);

// let ultimoElemento = document.body.lastChild;
// console.log(ultimoElemento);

// let ultimoElemento1 = document.body.lastElementChild; //USAR
// console.log(ultimoElemento1);

// let tieneNodo = document.body.hasChildNodes(); // devuelve true o false
// console.log(tieneNodo);

// 2ª PARTE
// nextSibling vs nextElementSibling
// previousSibling vs previousElementSibling
// parentNode vs parentElement

// let wrapper = document.body.children[1]; // se pueden ir concatenand para acceder a los elementos que queramos.
// console.log(wrapper);

// let div = wrapper.children[1];
// console.log(div);

// console.log(div.nextSibling);
// console.log(div.nextElementSibling);

// console.log(div.previousSibling);
// console.log(div.previousElementSibling);

// let h1 = div.previousElementSibling;
// h1.textContent = "Estoy siendo modificado desde el DOM"; // MODIFICA TEXTO
// console.log(h1);


// console.log(div.parentNode);
// console.log(div.parentElement);


// 3º PARTE
// PRIMER GRUPO
// document.getElementById() *** te devuelve un elemento
// getElementsByClassName() *** Uno o mas 
// getElementsByTagName() --> el nombre de las etiquetas *** un elemento o mas
// getElementByName() --- > OBSOLETO ¿?

// SEGUNDO GRUPO
// querySelector() con .wrapper ( clases)
// querySelectorAll() ---> te devuelve todos.


// let wrapper = document.getElementById("wrapper");
// console.log(wrapper);

// let link = document.getElementsByClassName("link");
// console.log(link);

// //  Como nos devuelve un HTMLCollection podemos acceder a sus elementos como si fuera un array
// console.log(link[0]);

// let links2 = wrapper.getElementsByClassName("link");
// console.log(links2);

// let div = document.getElementsByTagName("div");
// console.log(div);

// let divWrapper = wrapper.getElementsByTagName("div"); // para especificar que sean los de dentro del wrapper
// console.log(divWrapper);


// querySelector() // puedes obtener cualquier elemento

// let queryWrapperId = document.querySelector('#wrapper'); // solo la primera, por id
// console.log(queryWrapperId);

// let queryWrapperClass = document.querySelector('.wrapper'); // por clase
// console.log(queryWrapperClass);

// let queryWrapperAtributo = document.querySelector('[id="wrapper"]');
// console.log(queryWrapperAtributo);

// let queryDivEtiqueda = document.querySelector('div');
// console.log(queryDivEtiqueda);

// let queryDivEtiqueda2 = document.querySelectorAll('div');
// console.log(queryDivEtiqueda2);

// let queryLinkBold = document.querySelector('.link.bold');
// console.log(queryLinkBold);

// let queryPseudo = document.querySelector('.link:last-of-type');
// console.log(queryPseudo);


// Diferencias entre NodeList y HTMLCollection
// NodeList puede devolver cualquier tipo de elemento, HTMLCollection solo etiquetas HTML

// nodelist puede utilizar forEach y HTMLCollection no.

// let linksNode = document.querySelectorAll(".link");
// console.log(linksNode);
// linksNode.forEach(link => {console.log(link)});





// 4º PARTE----------------------------------------------
// className
// innerHTML
// outerHTML
// textContent

let wrapper = document.querySelector('#wrapper');

// Ver las propiedades de un objeto, tenemos console.dir();
console.log(wrapper);
console.dir(wrapper);

console.log(wrapper.className); // asi sabemos que nombre de clase tiene
wrapper.className = "container"; // cambiamos en nombre de la clase y ponemos uno nuevo
console.log(wrapper.className);

// Elemento de tipo a, tienen propiedades diferentes al resto (href)
let link = document.querySelector('.link.bold');
console.dir(link);
console.dir(link.href);

let title = document.querySelector('.title');
console.log(title.href);// como no existe pone undefined

// nodeName que retorna el nombre del nodo en el cual se llama a la propiedad
console.log(title.nodeName); // devuelve H1


// innerHTML va a retornar el html interno del nodo---------------------------------------------IMPORTANTE
console.log(wrapper.innerHTML);
//  Sirve para sobreescribir el html desde el cual se llama
// wrapper.innerHTML = `<h2> He sobreescrito el DOM</h2>`;
// wrapper.innerHTML = `<img src="error" onerror="alert('Te han hackeado!')"/>`;

// Otra propiedad es outerHTML
console.log(wrapper.outerHTML); // Modifica desde el padre.
// wrapper.outerHTML = `<h2> nuevo HTML </h2>`;

// text.Content es una propiedad que tienen los nodos de tipo elemento y es de tipo texto. SOLO ACEPTA TEXTO,  NO SE UTILIZA PARA HTML NI JS

console.log(title.textContent);
title.textContent = "Hola buenas";





// 5º PARTE--------------------------------------------
// setAttribute() 
// getAttribute()
// hasAttribute() devuelve true o false
// removeAttribute()


console.dir(title.getAttribute("href"));
console.dir(title.getAttribute("class"));

console.dir(title.id = "encabezado");// añadimos el id
console.dir(title.setAttribute("id","h1")); // primer parametro nombre del atributo y despues el valor
console.dir(title.setAttribute("src","google.com"));

let img = document.querySelector('img');
img.src = "https://www.google.es";
img.setAttribute("alt","");

console.log(img.hasAttribute("alt"));
img.removeAttribute("alt");

console.log(img.attributes);

// Si lo que queremos es dar atributos PERSONALIZADOS al elemento que queramos para utilizarlos con JS debemos utilizar la palabra "data"

let img2 = document.querySelector('[data-identificador="img"]');
console.log(img2);
console.log(img2.getAttribute("data-identificador")); // te devuelve lo que pone/contenido de ese atributo.

// DATASET -> te devuelve los elementos que hemos creado solo si se pone DATA
console.log(img.dataset);
console.log(img2.dataset);

