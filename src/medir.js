const { generarVentasNo } = require("./generador");

const {
    totalVendidoI,
    ventaMayorI,
    totalPorCiudadI,
    primeraVenta,
} = require("./analitica");

const tamanos = [100, 1000, 10000, 100000];

const resultados = [];

for (const n of tamanos) {

    const ventas = generarVentasNo(n);

    const contadorTotal = { operaciones: 0 };
    const contadorMayor = { operaciones: 0 };
    const contadorCiudad = { operaciones: 0 };
    const contadorPrimera = { operaciones: 0 };
    const clienteRecurrente = { operaciones: 0 };

    totalVendidoI(ventas, contadorTotal);

    ventaMayorI(ventas, contadorMayor);

    totalPorCiudadI(ventas, contadorCiudad);

    primeraVenta(ventas, contadorPrimera);


    resultados.push({
        n: n,
        totalVendido: contadorTotal.operaciones,
        ventaMayor: contadorMayor.operaciones,
        totalPorCiudad: contadorCiudad.operaciones,
        primeraVenta: contadorPrimera.operaciones
    });
}

console.log("\nRESULTADOS DE MEDICIÓN DE COMPLEJIDAD\n");

console.table(resultados);