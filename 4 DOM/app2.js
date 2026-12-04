let body = document.querySelector('body');
console.log(body);
body.innerHTML = `<img identificador="img" texto-mostrar="Virgen del Espino de Soria">`;
body.innerHTML += `<img data-identificador="img" data-texto-mostrar="Virgen del Espino de Soria"> `;
 body.innerHTML += `<div id="wrapper" class="wrapper">

        <h1 class="title">DOM(Documento Object Model)</h1>

        <div>
            <a href="#" class="link bold">Primer hijo</a>
            <a href="#" class="link">Segundo hijo</a>
            <a href="#" class="link">Tercer hijo</a>

        </div>

        <a href="#" class="link">Cuarto hijo</a>

        <form action="">
            <label for="telephone">Telefono</label>
            <input type="number" id="telephone" name="telefono">            
        </form>

    </div>`;
// let b1 = document.body;
// console.log(b1);
// b1.innerHTML = `<div id="wrapper" class="wrapper">

//         <h1 class="title">DOM(Documento Object Model)</h1>

//         <div>
//             <a href="#" class="link bold">Primer hijo</a>
//             <a href="#" class="link">Segundo hijo</a>
//             <a href="#" class="link">Tercer hijo</a>

//         </div>

//         <a href="#" class="link">Cuarto hijo</a>

//         <form action="">
//             <label for="telephone">Telefono</label>
//             <input type="number" id="telephone" name="telefono">            
//         </form>

//     </div>`;






