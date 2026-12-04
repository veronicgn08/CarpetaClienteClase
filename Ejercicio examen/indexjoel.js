//DATOS 
	//Creo el array con los objetos de cuentas
	let cuentas = [
		{iban:'ES01',titular: 'Ana López', saldo: 1500, movimientos: []},
		{iban:'ES02',titular: 'Luis Pérez', saldo: 320.50, movimientos: []},
		{iban:'ES03',titular: 'Marta Gil', saldo: 0, movimientos: []}
	];

//FUNCIONES AUXILIARES
    function buscarCuenta(iban){
        return cuentas.find(c => c.iban === iban);
    };

    function pedirCuenta(mensaje){
        let iban = promt(mensaje).trim().toUpperCase();
        let cuenta = buscarCuenta(iban);
            if(!cuenta){
                alert(`La cuenta no existe`);
            };

        return cuenta;
    };

    function pedirImporte(mensaje){
        let importe = Number(prompt(mensaje));
        if ( !Number.isFinite || importe <= 0){
            alert('Saldi debe ser mayor que 0');
            return null;
        };

        return importe;
    };

    function registrarMovimiento(cuenta,tipo,importe){
        cuenta.movimientos.push({
            tipo,
            importe,
            fecha: new Date().toLocaleString('es-ES')
        });
    };
//FUNCIONES DEL MENU
    function listarCuentas(){
        if(cuentas.length === 0){
            alert('no hay cuentas');
            return;
        };

        let texto = cuentas.map (c => ` ${iban} | ${titular} | ${c.saldo}`).join('\n');
        alert(texto);
    };

    function crearCuentas(){
        let iban = prompt('IBAN de la cuenta nueva').trim().toUpperCase();
        if(!iban){
            alert('IBAN obligatorio');
            return
        };

        if(cuentas.some(c => c.iban === iban)){
            alert('Ya existe una cuenta con ese IBAN');
            return;
        };

        let titular = prompt('Titular de la cuenta nueva').trim().toUpperCase();
        if(!titular){
            alert('Titular obligatorio');
            return
        };

        let saldo  = Number(prompt('Saldo de la cuenta nueva'));

        if ( !Number.isFinite || saldo < 0){
            alert('Saldi debe d eser un numero igual o mayor que 0');
            return;
        };
        let cuenta = {iban,titular,saldo,movimientos:[]};
        cuentas.push(cuenta);

        alert('Cuenta creada correctamente');
    };


    function consultarSaldo(){
        let cuenta = pedirCuenta('Iban de la cuenta: ');
        if(!cuenta)return;
        alert (`saldo de ${cuenta.titular}:${cuenta.saldo}`);
    };


    function ingresar(){
        let cuenta = pedirCuenta('Iban de la cuenta');
        if(!cuenta) return;

        let importe = pedirImporte('Importe a ingresar');
        if(importe === null) return;
        cuenta.saldo += importe;

        registrarMovimiento(cuenta,'Ingreso',importe);

        alert(`Ingreso realizado. Nuevo saldo: ${cuenta.saldo}`);

    };

    



    function retirar(){
        let cuenta = pedirCuenta('Iban de la cuenta');
        if(!cuenta) return;

        let importe = pedirImporte('Importe a retirar');
        
        cuenta.saldo -= importe;

        registrarMovimiento(cuenta,'Retirar',importe);

        alert(`Retirada realizado. Nuevo saldo: ${cuenta.saldo}`);
    };


    function transferir(){
        let origen = pedirCuenta('Iban de la cuenta origen');
        if(!origen) return;

        let destino = pedirCuenta('Iban cuenta destino');
        if(!destino) return;

        if(origen === destino){
            alert('Cuenta origen y cuenta destino deben ser diferentes');
            return;
        };

        let importe = pedirImporte('Importe a transferir');
        if(importe === null0)return;

        if(importe > origen.saldo){
            alert('Saldo insuficiente');
            return;
        };

        origen.saldo -= importe;
        destino.saldo += importe;

        registrarMovimiento(origen,`Transferencia enviada a ${destino.iban}`,importe);
        registrarMovimiento(destino,`Transferencia recibida ${origen.iban}`,importe);
        alert('Transferencia realizada');



    };



    function verMovimientos(){
        let cuenta = pedirCuenta ('IBAN de la cuenta');
        if(!cuenta) return;
        if(cuenta.movimientos.length === 0 ){
            alert('No hay movimientos');
            return;
        };

        let texto = cuentas.movimientos.map (c => ` ${c.fecha} | ${c.tipo} | ${c.importe}`).join('\n');
        alert(texto);

    };

    function eliminarCuenta(){
        let cuenta = pedirCuenta ('IBAN de la cuenta');
        if(!cuenta) return;

        if(cuenta.saldo !== 0){
            alert('Solo se puede eliminar si tiene saldo 0');
            return;
        };

        let indice = cuentas.findIndex(c => c.iban === cuenta.iban);
        cuentas.splice(indice,1);
        alert('Mostrar cuenta eliminada');
    };


    function resumenBanco(){
        if(cuentas.length === 0){
            alert('No hay cuentas');
            return;
        };

        let total = cuentas.reduce ((acc,c ) => acc + c.saldo,0);
        let media = total / cuentas.length;
        let mayor = cuentas.reduce((max,c) => (c.saldo > max.saldo ? c : max));
        alert(`Cuentas: ${cuentas.length} \n`+
            `Saldo total: ${total} \n`+
            `Saldo medio: ${media} \n`+
            `Saldo medio: ${mayor.titular} (${mayor.saldo})`
        );
    };



//MENU
	function mostrarMenu() {
		let eleccion = prompt(
        '1 => Listar cuentas'+'\n'+
		'2 => Crear cuentas'+'\n'+
		'3 => Consultar saldo'+'\n'+
		'4 => Ingresar dinero'+'\n'+
		'5 => Retirar dinero'+'\n'+
		'6 => Transferencia entre cuentas'+'\n'+
		'7 => Ver moviemientos de una cuenta'+'\n'+
		'8 => Eliminar cuenta'+'\n'+
		'9 => Resumen Banco'+'\n'+
		'0 => Salir'+'\n'
        +"Selecciona el menu: "
        );

        return eleccion;
	};


    function main (){
        let opcion;
        do{
            opcion = mostrarMenu();
            switch(opcion){
                case '1': listarCuentas(); break;
                case '2': crearCuentas(); break;
                case '3': consultarSaldo(); break;
                case '4': ingresar(); break;
                case '5': retirar(); break;
                case '6': transferir(); break;
                case '7': verMovimientos(); break;
                case '8': eliminarCuenta(); break;
                case '9': resumenBando(); break;
                case '0': alert("Adios"); break;
                default:alert("Opcion no valida");
            }
        }while(opcion !=='0');
    };

main();