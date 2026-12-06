// Funciones optimizadas del motor de analítica Café Origen
const { mostrarCiudad } = require("./analitica");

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

// --- MiniReto 10: Combos de regalo y frecuencias ---

function comboRegaloBruta(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }
    return null;
}

function comboRegalo(catalogo, valor) {
    const vistos = new Map();

    for (const p of catalogo) {
        const falta = valor - p.precio;
        if (vistos.has(falta)) {
            return [vistos.get(falta), p];
        }
        vistos.set(p.precio, p);
    }

    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const conteoPorCiudad = new Map();

    for (const venta of ventas) {
        const ciudad = mostrarCiudad(venta.ciudad);
        if (!conteoPorCiudad.has(ciudad)) {
            conteoPorCiudad.set(ciudad, new Map());
        }
        const productos = conteoPorCiudad.get(ciudad);
        productos.set(venta.producto, (productos.get(venta.producto) || 0) + 1);
    }

    const resultado = {};
    // Regla de desempate: gana el producto que apareció primero (uso de > estricto)
    for (const [ciudad, productos] of conteoPorCiudad) {
        let estrella = null;
        let maxApariciones = 0;

        for (const [producto, apariciones] of productos) {
            if (apariciones > maxApariciones) {
                maxApariciones = apariciones;
                estrella = producto;
            }
        }

        resultado[ciudad] = estrella;
    }

    return resultado;
}

function primerClienteUnico(ventas) {
    const compras = comprasPorCliente(ventas);

    for (const venta of ventas) {
        if (compras.get(venta.cliente) === 1) {
            return venta.cliente;
        }
    }

    return null;
}

module.exports = {
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap,
    comboRegaloBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico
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

    // --- Pruebas MiniReto 10 ---
    const catalogo = require("./catalogo");
    console.log("\n=== Pruebas MiniReto 10 ===");

    for (const valor of [87000, 61000, 84000, 50000]) {
        const resBruta = comboRegaloBruta(catalogo, valor);
        const resMap = comboRegalo(catalogo, valor);
        assert.deepStrictEqual(resBruta, resMap);
        console.log(
            `Combo $${valor.toLocaleString("es-CO")}:`,
            resMap ? resMap.map((p) => p.producto).join(" + ") : "null (sin combinación)"
        );
    }

    const estrellas = productoEstrellaPorCiudad(ventasDia1);
    console.log("Producto estrella por ciudad (Día 1):", estrellas);
    assert.deepStrictEqual(productoEstrellaPorCiudad([]), {});

    const unico = primerClienteUnico(ventasDia1);
    assert.equal(unico, "C04");
    assert.equal(primerClienteUnico([]), null);
    console.log("Primer cliente único (Día 1):", unico);
}
