import { generarVentasNo } from './generador.js';
import { normalizar, valorVenta } from './analitica.js';

export function totalCiudadCadena(ventas, ciudad) {
    const objetivo = normalizar(ciudad);
    return ventas
        .map((v) => ({ ...v, ciudad: normalizar(v.ciudad) }))
        .filter((v) => v.ciudad === objetivo)
        .map((v) => valorVenta(v))
        .reduce((acum, valor) => acum + valor, 0);
}

export function totalCiudadUnaPasada(ventas, ciudad) {
    const objetivo = normalizar(ciudad);
    let total = 0;
    for (const v of ventas) {
        if (normalizar(v.ciudad) === objetivo) {
            total += valorVenta(v);
        }
    }
    return total;
}

// Decisión para el motor v0.2: usar la versión de una pasada
export const totalCiudad = totalCiudadUnaPasada;

// Comprobación con 10.000 ventas
const ventas = generarVentasNo(10000);
const ciudadPrueba = 'Medellín';

console.time('totalCiudadCadena');
const resCadena = totalCiudadCadena(ventas, ciudadPrueba);
console.timeEnd('totalCiudadCadena');

console.time('totalCiudadUnaPasada');
const resUnaPasada = totalCiudadUnaPasada(ventas, ciudadPrueba);
console.timeEnd('totalCiudadUnaPasada');

console.log({
    resCadena,
    resUnaPasada,
    sonIguales: resCadena === resUnaPasada,
});