const ventasOriginales = require("./datos");

function normalizar(texto) {
    return String(texto)
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total += valorVenta(venta);
    }

    return total;
}

function totalVendidoI(ventas, contador) {
    let total = 0;

    for (const venta of ventas) {
        contador.operaciones++;
        total += valorVenta(venta);
    }

    return total;
}

function ventaMayorI(ventas, contador) {
    let mayor = null;

    for (const venta of ventas) {
        contador.operaciones++;

        if (mayor === null) {
            mayor = venta;
        } else {
            contador.operaciones++;

            if (valorVenta(venta) > valorVenta(mayor)) {
                mayor = venta;
            }
        }
    }

    return mayor;
}

function totalPorCiudadI(ventas, contador) {
    const totales = {};

    for (const venta of ventas) {
        contador.operaciones++;

        const ciudad = venta.ciudad;

        contador.operaciones++;

        if (!totales[ciudad]) {
            totales[ciudad] = 0;
        }

        totales[ciudad] += valorVenta(venta);
    }

    return totales;
}

function primeraVenta(ventas, contador) {
    contador.operaciones++;

    return ventas[0] || null;
}

function unidadesVendidas(ventas) {
    let unidades = 0;

    for (const venta of ventas) {
        unidades += venta.cantidad;
    }

    return unidades;
}

function ventaMayor(ventas) {
    if (ventas.length === 0) return null;

    let mayor = ventas[0];

    for (const venta of ventas) {
        if (valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }

    return mayor;
}

function ticketPromedio(ventas) {
    let total = 0;
    let validas = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total += valorVenta(venta);
            validas++;
        }
    }

    return validas === 0 ? 0 : total / validas;
}

function ventasPorCiudad(ventas, ciudad) {
    const buscada = ciudad.trim().toLowerCase();
    let total = 0;

    for (const venta of ventas) {
        if (venta.ciudad.trim().toLowerCase() === buscada) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function totalVendidoM(ventas) {
    return ventas.reduce(
        (acum, venta) => acum + valorVenta(venta),
        0
    );
}

function unidadesVendidasM(ventas) {
    return ventas.reduce(
        (acum, venta) => acum + venta.cantidad,
        0
    );
}

function ventasPorCiudadM(ventas, ciudad) {
    const buscada = ciudad.trim().toLowerCase();

    return ventas
        .filter(venta =>
            venta.ciudad.trim().toLowerCase() === buscada
        )
        .reduce(
            (acum, venta) => acum + valorVenta(venta),
            0
        );
}

function totalPorCiudadConCiclos(ventas) {
    const resultado = {};

    for (const venta of ventas) {
        const ciudad = venta.ciudad.trim();

        const nombre = Object.keys(resultado).find(
            clave => clave.toLowerCase() === ciudad.toLowerCase()
        ) || ciudad;

        resultado[nombre] =
            (resultado[nombre] || 0) + valorVenta(venta);
    }

    return resultado;
}

function totalPorCiudad(ventas) {
    return ventas.reduce((acum, venta) => {
        const ciudad = venta.ciudad.trim();

        const nombre = Object.keys(acum).find(
            clave => clave.toLowerCase() === ciudad.toLowerCase()
        ) || ciudad;

        acum[nombre] =
            (acum[nombre] || 0) + valorVenta(venta);

        return acum;
    }, {});
}

function unidadesPorProductoConCiclos(ventas) {
    const resultado = {};

    for (const venta of ventas) {
        const producto = venta.producto;

        resultado[producto] =
            (resultado[producto] || 0) + venta.cantidad;
    }

    return resultado;
}

function unidadesPorProducto(ventas) {
    return ventas.reduce((acum, venta) => {
        acum[venta.producto] =
            (acum[venta.producto] || 0) + venta.cantidad;

        return acum;
    }, {});
}

function topProductosPorValorConCiclos(ventas, k) {
    const resultado = {};

    for (const venta of ventas) {
        const producto = venta.producto;

        resultado[producto] =
            (resultado[producto] || 0) + valorVenta(venta);
    }

    return Object.entries(resultado)
        .map(([producto, valor]) => ({ producto, valor }))
        .sort((a, b) => b.valor - a.valor)
        .slice(0, k);
}

function topProductosPorValor(ventas, k) {
    const agrupados = ventas.reduce((acum, venta) => {
        acum[venta.producto] =
            (acum[venta.producto] || 0) + valorVenta(venta);

        return acum;
    }, {});

    return Object.entries(agrupados)
        .map(([producto, valor]) => ({ producto, valor }))
        .sort((a, b) => b.valor - a.valor)
        .slice(0, k);
}

function ventasParaFecha(ventas, fecha) {
    return ventas.filter(venta => venta.fecha === fecha);
}

function resumenConMetodos(ventas) {
    const totalVendido = totalVendidoM(ventas);

    const unidades = unidadesVendidasM(ventas);

    const ventasValidas = ventas.filter(
        venta => venta.cantidad > 0
    );

    const ticketPromedio = ventasValidas.length === 0
        ? 0
        : totalVendidoM(ventasValidas) / ventasValidas.length;

    const ventaMayor = ventas.length === 0
        ? null
        : ventas.reduce((mayor, venta) =>
            valorVenta(venta) > valorVenta(mayor)
                ? venta
                : mayor
        );

    return {
        totalVendido,
        unidades,
        ticketPromedio,
        ventaMayor
    };
}

function ventasPorCiudadConMetodos(ventas) {
    return totalPorCiudad(ventas);
}

function unidadesPorProductoConMetodos(ventas) {
    return unidadesPorProducto(ventas);
}

function topProductosConMetodos(ventas, k) {
    return topProductosPorValor(ventas, k).map(item => ({
        producto: item.producto,
        total: item.valor
    }));
}

function mostrarCiudad(ciudad) {
    const ciudades = {
        "medellín": "Medellín",
        "bogotá": "Bogotá",
        "cali": "Cali",
        "pereira": "Pereira"
    };

    return ciudades[ciudad.trim().toLowerCase()] || ciudad.trim();
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];

    console.time('Medición tiempo con 1000 registros.');
    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (
                ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)
            ) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }

    console.timeEnd('Medición tiempo con 1000 registros.');
    return recurrentes;
}

module.exports = {
    normalizar,
    ventasOriginales,
    valorVenta,

    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,

    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudadConCiclos,
    totalPorCiudad,
    unidadesPorProductoConCiclos,
    unidadesPorProducto,
    topProductosPorValorConCiclos,
    topProductosPorValor,

    ventasParaFecha,
    resumenConMetodos,
    ventasPorCiudadConMetodos,
    unidadesPorProductoConMetodos,
    topProductosConMetodos,
    mostrarCiudad,

    totalVendidoI,
    ventaMayorI,
    totalPorCiudadI,
    primeraVenta,
    clientesRecurrentes
};