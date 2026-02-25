const miCuenta = {
    titular: "Tu Nombre",
    saldo: 1000,
    tipo: "Cuenta Corriente",
    historialMovimientos: []
};

// Creamos la función para consultar el saldo
const consultarSaldo = () => {
    return "Tu saldo actual es: $" + miCuenta.saldo;
};


// Definimos la función para depositar dinero
const depositar = (monto) => {
    if (monto > 0) { 
        miCuenta.saldo = miCuenta.saldo + monto; // Actualizamos el saldo
      miCuenta.historialMovimientos.push({
    tipo: "deposito",
    monto: monto,
    saldoFinal: miCuenta.saldo
});
        return "Depósito exitoso. Tu nuevo saldo es: $" + miCuenta.saldo;
    } else {
        return "El monto debe ser mayor a 0.";
    }
};

//Función para Retirar dinero 

const retirar = (monto) => {
    // Verificamos si el monto es válido y si hay dinero suficiente
    if (monto > 0 && monto <= miCuenta.saldo) {
        miCuenta.saldo = miCuenta.saldo - monto; // Actualizamos el saldo
      miCuenta.historialMovimientos.push({
    tipo: "retiro",
    monto: monto,
    saldoFinal: miCuenta.saldo
});
        return "Retiro exitoso. Saldo restante: $" + miCuenta.saldo;
    } else if (monto > miCuenta.saldo) {
        return "Error: Saldo insuficiente.";
    } else {
        return "Error: Monto no válido.";
    }
};

//Función transferencia
const transferir = (monto, destinatario) => {
    if (monto > 0 && monto <= miCuenta.saldo) {
        miCuenta.saldo = miCuenta.saldo - monto; // Restamos del saldo
        miCuenta.historialMovimientos.push({
            tipo: "transferencia",
            destinatario: destinatario,
            monto: monto,
            saldoFinal: miCuenta.saldo
        });
        return `Transferencia de $${monto} a ${destinatario} exitosa. Saldo restante: $${miCuenta.saldo}`;
    } else {
        return "Error: Monto no válido o saldo insuficiente.";
    }
};


//Historial de movimientos
const mostrarHistorial = () => {
    if (miCuenta.historialMovimientos.length === 0) {
        return "No hay movimientos aún.";
    }
    return "--- HISTORIAL DE MOVIMIENTOS ---\n" + miCuenta.historialMovimientos.map(mov => {
        if (mov.tipo ==="transferencia"){
            return `${mov.tipo} a ${mov.destinatario}: $${mov.monto} (Saldo final: $${mov.saldoFinal})`;
        }else { 
            return `${mov.tipo}: $${mov.monto} (Saldo final: $${mov.saldoFinal})`;

        }
            
}).join("\n");
};



//Menú interactivo
let opcion = "";

while (true) {

    opcion = prompt(
        "--- MENÚ ---\n" +
        "1. Ver Saldo\n" +
        "2. Depositar\n" +
        "3. Retirar\n" +
        "4. Transferir\n" +
        "5. Ver Historial\n" +
        "6. Salir\n" +
        "Seleccione una opción:"
    );

    switch (opcion) {

        case "1":
            alert(consultarSaldo());
            break;

        case "2":
            let deposito = Number(prompt("Monto a depositar:"));

            if (isNaN(deposito)) {
                alert("Error: Ingresa un número válido.");
            } else {
                alert(depositar(deposito));
            }
            break;

        case "3":
            let retiro = Number(prompt("Monto a retirar:"));

            if (isNaN(retiro)) {
                alert("Error: Ingresa un número válido.");
            } else {
                alert(retirar(retiro));
            }
            break;

        case "4":
            let montoTransferencia = Number(prompt("Monto a transferir:"));
            let destinatario = prompt("Nombre del destinatario:");

            if (isNaN(montoTransferencia) || !destinatario || destinatario.trim() === "") {
                alert("Error: Datos inválidos.");
            } else {
                alert(transferir(montoTransferencia, destinatario));
            }
            break;

        case "5":
            alert(mostrarHistorial());
            break;

        case "6":
            alert("Saliendo del sistema...");
            break;

        default:
            alert("Opción no válida.");
    }
    if (opcion === "6") {
        break;
}}
