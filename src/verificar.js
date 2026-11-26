
const assert = require("node:assert/strict");

const ventas = require("./datos");
const analitica = require("./analitica");

let errores = 0;

function compararResultados(nombre, ciclos, metodos) {
    try {
        assert.deepStrictEqual(metodos, ciclos);
        console.log(`OK: ${nombre}`);
    } catch (error) {
        errores++;
        console.log(`DIFERENTE: ${nombre}`);
        console.log("Resultado ciclos:", ciclos);
        console.log("Resultado métodos:", metodos);
    }
}

const ordenOriginal = JSON.stringify(ventas);

compararResultados(
    "Total vendido",
    analitica.totalVendido(ventas),
    analitica.totalVendidoM(ventas)
);

compararResultados(
    "Unidades vendidas",
    analitica.unidadesVendidas(ventas),
    analitica.unidadesVendidasM(ventas)
);

compararResultados(
    "Ventas por Medellín",
    analitica.ventasPorCiudad(ventas, "Medellín"),
    analitica.ventasPorCiudadM(ventas, "Medellín")
);

compararResultados(
    "Ventas por ciudad normalizada",
    analitica.ventasPorCiudad(ventas, " MEDELLÍN "),
    analitica.ventasPorCiudadM(ventas, " MEDELLÍN ")
);

compararResultados(
    "Total vendido por ciudad",
    analitica.totalPorCiudadConCiclos(ventas),
    analitica.totalPorCiudad(ventas)
);

const ciudades = analitica.totalPorCiudad(ventas);

assert.equal(Object.keys(ciudades).length, 4);

assert.ok(Object.hasOwn(ciudades, "Medellín"));
assert.ok(Object.hasOwn(ciudades, "Bogotá"));
assert.ok(Object.hasOwn(ciudades, "Cali"));
assert.ok(Object.hasOwn(ciudades, "Pereira"));

console.log("OK: las cuatro ciudades están agrupadas correctamente.");

compararResultados(
    "Unidades agrupadas por producto",
    analitica.unidadesPorProductoConCiclos(ventas),
    analitica.unidadesPorProducto(ventas)
);

compararResultados(
    "Top 3 productos por valor",
    analitica.topProductosPorValorConCiclos(ventas, 3),
    analitica.topProductosPorValor(ventas, 3)
);

const top3 = analitica.topProductosPorValor(ventas, 3);

assert.equal(top3.length, 3);

for (let i = 0; i < top3.length - 1; i++) {
    assert.ok(top3[i].valor >= top3[i + 1].valor);
}

console.log("OK: top 3 ordenado de mayor a menor.");

assert.equal(analitica.totalVendido([]), 0);
assert.equal(analitica.totalVendidoM([]), 0);

assert.equal(analitica.unidadesVendidas([]), 0);
assert.equal(analitica.unidadesVendidasM([]), 0);

assert.equal(analitica.ticketPromedio([]), 0);
assert.equal(analitica.ventaMayor([]), null);

assert.equal(analitica.ventasPorCiudad([], "Medellín"), 0);
assert.equal(analitica.ventasPorCiudadM([], "Medellín"), 0);

assert.deepStrictEqual(analitica.totalPorCiudad([]), {});
assert.deepStrictEqual(analitica.unidadesPorProducto([]), {});
assert.deepStrictEqual(analitica.topProductosPorValor([], 3), []);

console.log("OK: casos borde con arreglos vacíos.");

assert.equal(JSON.stringify(ventas), ordenOriginal);

console.log("OK: el arreglo original conserva su orden.");

console.log("\n================================");
console.log("RESULTADO DE LAS VERIFICACIONES");
console.log("================================");

if (errores === 0) {
    console.log("TODAS LAS PRUEBAS FUERON EXITOSAS.");
} else {
    console.log(`Se encontraron ${errores} diferencias.`);
    process.exitCode = 1;
}