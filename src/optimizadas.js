// Funciones optimizadas del motor de analítica Café Origen

// --- MiniReto 9: Clientes recurrentes en tiempo lineal ---

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const venta of ventas) {
        if (vistos.has(venta.cliente)) {
            recurrentes.add(venta.cliente);
        } else {
            vistos.add(venta.cliente);
        }
    }

    return [...recurrentes];
}

function comprasPorCliente(ventas) {
    const compras = new Map();

    for (const venta of ventas) {
        compras.set(venta.cliente, (compras.get(venta.cliente) || 0) + 1);
    }

    return compras;
}

function clientesRecurrentesMap(ventas) {
    const compras = comprasPorCliente(ventas);
    const recurrentes = [];

    for (const [cliente, cantidad] of compras) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}

module.exports = {
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap
};

if (require.main === module) {
    const assert = require("node:assert/strict");
    const ventasDia1 = require("./datos");
    const { clientesRecurrentes } = require("./analitica");
    const { generarVentasNo } = require("./generador");

    const ordenar = (arr) => [...arr].sort();

    // Verificación con Día 1
    const orig1 = ordenar(clientesRecurrentes(ventasDia1));
    const set1 = ordenar(clientesRecurrentesSet(ventasDia1));
    const map1 = ordenar(clientesRecurrentesMap(ventasDia1));
    assert.deepStrictEqual(orig1, set1);
    assert.deepStrictEqual(orig1, map1);
    console.log("OK Día 1:", set1);

    // Verificación con 5.000 ventas
    const ventas5k = generarVentasNo(5000);
    const orig5k = ordenar(clientesRecurrentes(ventas5k));
    const set5k = ordenar(clientesRecurrentesSet(ventas5k));
    const map5k = ordenar(clientesRecurrentesMap(ventas5k));
    assert.deepStrictEqual(orig5k, set5k);
    assert.deepStrictEqual(orig5k, map5k);
    console.log(`OK 5.000 ventas (${set5k.length} clientes recurrentes iguales)`);

    // Mediciones comparativas
    for (const n of [1000, 10000, 100000]) {
        const ventas = generarVentasNo(n);
        console.log(`\n--- n = ${n.toLocaleString("es-CO")} ---`);

        if (n <= 10000) {
            console.time("Original");
            clientesRecurrentes(ventas);
            console.timeEnd("Original");
        } else {
            console.log("Original: omitida en 100.000 (tarda decenas de segundos / ~1 min)");
        }

        console.time("Set");
        clientesRecurrentesSet(ventas);
        console.timeEnd("Set");

        console.time("Map");
        clientesRecurrentesMap(ventas);
        console.timeEnd("Map");
    }
}
