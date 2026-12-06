const ventasDia1 = require("./datos");
const analitica = require("./analitica");
const { generarVentasNo } = require("./generador");
const catalogo = require("./catalogo");
const {
    clientesRecurrentesSet,
    productoEstrellaPorCiudad,
    comboRegalo,
    primerClienteUnico,
    ventasDiarias,
    mejorSemana,
    parMasCercano
} = require("./optimizadas");

function formatoCOP(valor) {
    return `${Math.round(valor).toLocaleString("es-CO")} COP`;
}

function ventasPorCiudadRapido(ventas) {
    const totales = new Map();
    for (const venta of ventas) {
        const ciudad = analitica.mostrarCiudad(venta.ciudad);
        totales.set(ciudad, (totales.get(ciudad) || 0) + analitica.valorVenta(venta));
    }
    return [...totales.entries()].sort((a, b) => b[1] - a[1]);
}

function imprimirReporte(ventas, etiquetaOrigen) {
    console.time("Reporte v1.0");

    const resumen = analitica.resumenConMetodos(ventas);
    const ciudadesOrdenadas = ventasPorCiudadRapido(ventas);
    const topProductos = analitica.topProductosConMetodos(ventas, 3);
    const recurrentes = clientesRecurrentesSet(ventas);
    const estrellas = productoEstrellaPorCiudad(ventas);
    const combo = comboRegalo(catalogo, 87000);
    const comboCorp = parMasCercano(catalogo, 100000);
    const clienteCupon = primerClienteUnico(ventas);
    const racha = mejorSemana(ventasDiarias, 7);

    console.log("\n================================================");
    console.log(`   ANALÍTICA CAFÉ ORIGEN v1.0 (${etiquetaOrigen})`);
    console.log("================================================");

    // 1. RESUMEN GENERAL
    console.log("\n1. RESUMEN GENERAL");
    console.log("------------------------------------------------");
    console.log(`Ventas registradas: ${ventas.length.toLocaleString("es-CO")}`);
    console.log(`Total vendido: ${formatoCOP(resumen.totalVendido)}`);
    console.log(`Unidades vendidas: ${resumen.unidades.toLocaleString("es-CO")}`);
    console.log(`Ticket promedio: ${formatoCOP(resumen.ticketPromedio)}`);
    if (resumen.ventaMayor === null) {
        console.log("Venta más grande: No hay ventas.");
    } else {
        console.log(
            `Venta más grande: ${resumen.ventaMayor.producto} - ${formatoCOP(analitica.valorVenta(resumen.ventaMayor))}`
        );
    }

    // 2. VENTAS POR CIUDAD
    console.log("\n2. VENTAS POR CIUDAD");
    console.log("------------------------------------------------");
    if (ciudadesOrdenadas.length === 0) {
        console.log("No hay ventas registradas.");
    } else {
        for (const [ciudad, total] of ciudadesOrdenadas) {
            console.log(`${ciudad.padEnd(15)} ${formatoCOP(total)}`);
        }
    }

    // 3. TOP 3 PRODUCTOS POR VALOR
    console.log("\n3. TOP 3 PRODUCTOS POR VALOR");
    console.log("------------------------------------------------");
    if (topProductos.length === 0) {
        console.log("No hay ventas registradas.");
    } else {
        topProductos.forEach((item, indice) => {
            console.log(`${indice + 1}. ${item.producto}: ${formatoCOP(item.total)}`);
        });
    }

    // 4. CLIENTES RECURRENTES
    console.log("\n4. CLIENTES RECURRENTES");
    console.log("------------------------------------------------");
    console.log(`Total de clientes recurrentes: ${recurrentes.length.toLocaleString("es-CO")}`);
    if (recurrentes.length > 0 && recurrentes.length <= 15) {
        console.log(`Listado: ${recurrentes.join(", ")}`);
    }

    // 5. PRODUCTO ESTRELLA POR CIUDAD
    console.log("\n5. PRODUCTO ESTRELLA POR CIUDAD");
    console.log("------------------------------------------------");
    const entradasEstrella = Object.entries(estrellas);
    if (entradasEstrella.length === 0) {
        console.log("No hay ventas registradas.");
    } else {
        for (const [ciudad, producto] of entradasEstrella) {
            console.log(`${ciudad.padEnd(15)} ${producto}`);
        }
    }

    // 6. COMBOS Y PROMOCIONES
    console.log("\n6. COMBOS Y CUPÓN DE REGRESO");
    console.log("------------------------------------------------");
    console.log(
        `Combo tarjeta regalo ($87.000): ${combo ? combo.map((p) => p.producto).join(" + ") : "Sin combinación"}`
    );
    console.log(
        `Combo corporativo (máx. $100.000): ${
            comboCorp
                ? `${comboCorp[0].producto} + ${comboCorp[1].producto} (${formatoCOP(comboCorp[0].precio + comboCorp[1].precio)})`
                : "Sin combinación"
        }`
    );
    console.log(`Cliente para cupón de regreso: ${clienteCupon ?? "Ninguno"}`);

    // 7. MEJOR SEMANA DE SEPTIEMBRE
    console.log("\n7. MEJOR SEMANA DE SEPTIEMBRE");
    console.log("------------------------------------------------");
    if (racha) {
        console.log(
            `Del día ${racha.inicio + 1} al ${racha.inicio + 7} (total: ${formatoCOP(racha.total * 1000)})`
        );
    } else {
        console.log("Sin datos suficientes.");
    }

    console.log("\n================================================");
    console.timeEnd("Reporte v1.0");
    console.log("================================================\n");
}

const n = Number(process.argv[2]);
const ventas = n > 0 ? generarVentasNo(n) : ventasDia1;
const etiqueta = n > 0 ? `${n.toLocaleString("es-CO")} ventas generadas` : "Datos reales Día 1";

imprimirReporte(ventas, etiqueta);
