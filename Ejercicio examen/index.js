	//Creo el array con los objetos de cuentas
	let cuentas = [
		{iban:'ES01',titular: 'Ana López', saldo: 1500, movimientos: []},
		{iban:'ES02',titular: 'Luis Pérez', saldo: 320.50, movimientos: []},
		{iban:'ES03',titular: 'Marta Gil', saldo: 0, movimientos: []}
	]
	
	// Esto es para que el enu se muestre
	function mostrarMenu() {
		return prompt('1 => Listar cuentas'+'\n'+
		'2 => Crear cuentas'+'\n'+
		'3 => Consultar saldo'+'\n'+
		'4 => Ingresar dinero'+'\n'+
		'5 => Retirar dinero'+'\n'+
		'6 => Transferencia entre cuentas'+'\n'+
		'7 => Ver moviemientos de una cuenta'+'\n'+
		'8 => Eliminar cuenta'+'\n'+
		'9 => Resumen Banco'+'\n'+
		'0 => Salir'+'\n'+"Selecciona el menu: ");
	};

// declaro la variable eleccion para usarla en la seleccion de menu
let opcion;

		//  Do...while, mientras la eleccion sea distinta a 0 el menu se seguira mostrando
        do{			

			opcion = mostrarMenu();

			switch (opcion){
				case '1':
					// Muestro las cuentas que hay en el banco
                     listarCuentas();
					break;
				case '2':
					// Crear una cuentas
                    crearCuenta ();
					break;
				case '3':
                    alert("Consulta");
					break;
				case '4':
                    alert("Ingresa");
					break;
				case '5':
                    alert("Retirar");
					break;
				case '6':
                    alert("Transferencia");
					break;
				case '7':
                    alert("Movimientos");
					break;
				case '8':
                    alert("Eliminar cuenta");
					break;
				case '9':
                    alert("Resumen");
					break;		
 			}
  		}while(opcion!=='0');

// Ejercicio1------------------------------------
// Funcion para listar las cuentas
function listarCuentas(){
	let lista ="";
	cuentas.forEach(e => {
		lista += `IBAN ${e.iban} titular ${e.titular} con saldo ${e.saldo} \n`
	});
	alert (lista);
};

// Ejercicio2------------------------------------
//  Crear cuenta
	function crearCuenta (){
		iban = prompt('Introduce el iban').trim().toUpperCase();

		comprobarFuncionSome = e => e.iban === iban;
		let comprobarIban = cuentas.some(comprobarFuncionSome);
		 
		while(iban === "" || comprobarIban == true){
			iban = prompt('Introduce UN iban').trim().toUpperCase();
			comprobarIban = cuentas.some(comprobarFuncionSome);
		};

		do{
			titular = prompt('Introduce el nombre del titular').trim();
		}while(titular === "");
		
		do {
			saldo = prompt('Introduce saldo');
			saldo = parseInt(saldo);
			console.log(typeof saldo);
			console.log(saldo);
		}while(saldo < 0 || isNaN(saldo) );
		
		movimientos = [];
		cuentas.push({iban,titular,saldo,movimientos});
	}



// Ejercicio 3 
// consultar saldo de cuenta 

function consultarCuenta (){
	iban = prompt('Introduce su iban para consultar su saldo').trim().toUpperCase();
	cuentas.forEach(e => { 
		e.iban === iban;
		alert(`La cuenta con IBAN ${e.iban} titular ${e.titular} con SALDO ${e.saldo} \n`)
		
	});
	
}