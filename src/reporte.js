
const analitica = require("./analitica");

// Formato de pesos colombianos.
function formatoCOP(valor) {
    return `${valor.toLocaleString("es-CO")} COP`;
}

function imprimirReporte(fecha) {
    const ventas = analitica.ventasParaFecha(
        analitica.ventasOriginales,
        fecha
    );

    const resumen = analitica.resumenConMetodos(ventas);

    const ciudades =
        analitica.ventasPorCiudadConMetodos(ventas);

    const unidadesPorProducto =
        analitica.unidadesPorProductoConMetodos(ventas);

    const topProductos =
        analitica.topProductosConMetodos(ventas, 3);

    console.log("\n========================================");
    console.log(`       REPORTE CAFÉ ORIGEN: ${fecha}`);
    console.log("========================================");

    // 1. RESUMEN GENERAL
    console.log("\n1. RESUMEN GENERAL");
    console.log("----------------------------------------");

    console.log(`Ventas registradas: ${ventas.length}`);
    console.log(`Total vendido: ${formatoCOP(resumen.totalVendido)}`);
    console.log(`Unidades vendidas: ${resumen.unidades}`);
    console.log(
        `Ticket promedio: ${formatoCOP(resumen.ticketPromedio)}`
    );

    if (resumen.ventaMayor === null) {
        console.log("Venta más grande: No hay ventas.");
    } else {
        console.log(
            `Venta más grande: ${resumen.ventaMayor.producto} - ` +
            formatoCOP(analitica.valorVenta(resumen.ventaMayor))
        );
    }

    // 2. VENTAS POR CIUDAD
    console.log("\n2. VENTAS POR CIUDAD");
    console.log("----------------------------------------");

    const ciudadesOrdenadas = Object.entries(ciudades).sort(
        (a, b) => b[1] - a[1]
    );

    if (ciudadesOrdenadas.length === 0) {
        console.log("No hay ventas para esta fecha.");
    } else {
        for (const [ciudad, total] of ciudadesOrdenadas) {
            console.log(
                `${analitica.mostrarCiudad(ciudad)}: ${formatoCOP(total)}`
            );
        }
    }

    // 3. UNIDADES POR PRODUCTO
    console.log("\n3. UNIDADES POR PRODUCTO");
    console.log("----------------------------------------");

    const productosOrdenados = Object.entries(
        unidadesPorProducto
    ).sort((a, b) => b[1] - a[1]);

    if (productosOrdenados.length === 0) {
        console.log("No hay ventas para esta fecha.");
    } else {
        for (const [producto, unidades] of productosOrdenados) {
            console.log(`${producto}: ${unidades} unidades`);
        }
    }

    // 4. TOP 3 PRODUCTOS POR VALOR
    console.log("\n4. TOP 3 PRODUCTOS POR VALOR");
    console.log("----------------------------------------");

    if (topProductos.length === 0) {
        console.log("No hay ventas para esta fecha.");
    } else {
        topProductos.forEach((item, indice) => {
            console.log(
                `${indice + 1}. ${item.producto}: ` +
                formatoCOP(item.total)
            );
        });
    }

    console.log("\n========================================");
    console.log("          FIN DEL REPORTE");
    console.log("========================================\n");
}

// Día con ventas.
imprimirReporte("2026-09-01");

// Día sin ventas.
imprimirReporte("2026-09-07");