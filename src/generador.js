function generarVentasNo(n) {
    const PRODUCTOS = [
        { nombre: "Origen Huila 500 g", precio: 42000 },
        { nombre: "Origen Nariño 500 g", precio: 45000 },
        { nombre: "Blend Casa 1 kg", precio: 78000 },
        { nombre: "Descafeinado 500 g", precio: 48000 }
    ];

    const CIUDADES = [
        "Medellín",
        "Bogotá",
        "Cali",
        "Barranquilla"
    ];

    const ventas = [];

    const numeroClientes = Math.max(1, Math.floor(n / 3));

    function azar(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    for (let i = 0; i < n; i++) {
        const producto = PRODUCTOS[azar(0, PRODUCTOS.length - 1)];

        const venta = {
            id: i + 1,
            fecha: `2026-09-${String(azar(1, 28)).padStart(2, "0")}`,
            cliente: `C${String(azar(1, numeroClientes)).padStart(2, "0")}`,
            producto: producto.nombre,
            ciudad: CIUDADES[azar(0, CIUDADES.length - 1)],
            cantidad: azar(1, 5),
            precio: producto.precio
        };

        ventas.push(venta);
    }

    return ventas;
}

module.exports = { generarVentasNo };