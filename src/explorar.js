const ventas = require("./datos");

console.log("=== Registros de ventas ===");

ventas.forEach((venta, indice) => {
    console.log(
        `${indice + 1}.`,
        `${venta.fecha} | ${venta.cliente} | ${venta.producto} |`,
        `cantidad: ${venta.cantidad} | precio: ${venta.precio} |`,
        `ciudad: [${venta.ciudad}]`
    );
});

console.log("\n=== Casos que conviene revisar ===");

ventas.forEach((venta, indice) => {
    if (venta.cantidad === 0) {
        console.log(`Venta ${indice + 1}: cantidad igual a cero.`);
    }

    if (venta.ciudad !== venta.ciudad.trim()) {
        console.log(`Venta ${indice + 1}: hay espacios extra en la ciudad.`);
    }

    if (venta.ciudad !== venta.ciudad.trim().toLocaleLowerCase("es-CO")) {
        console.log(
            `Venta ${indice + 1}: ciudad con mayúsculas o espacios inconsistentes.`
        );
    }
});

const comprasPorCliente = {};

for (const venta of ventas) {
    comprasPorCliente[venta.cliente] =
        (comprasPorCliente[venta.cliente] || 0) + 1;
}

console.log("\nCompras por cliente:", comprasPorCliente);