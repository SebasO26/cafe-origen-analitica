# Bitácora — Café Origen Analytica

## Objetivo

Construir una primera versión de un motor de analítica para responder
preguntas sobre ventas de Café Origen.

## Estructura de los datos

Cada elemento del arreglo `ventas` representa una venta.

| Propiedad | Tipo | Significado |
|---|---|---|
| `fecha` | string | Fecha de la venta en formato `YYYY-MM-DD`. |
| `cliente` | string | Identificador del cliente. |
| `producto` | string | Producto vendido. |
| `cantidad` | number | Unidades vendidas. |
| `precio` | number | Precio por unidad en pesos colombianos. |
| `ciudad` | string | Ciudad asociada a la venta. |

## Problemas observados y decisiones

- Hay clientes repetidos. Se conservan porque un cliente puede comprar más
  de una vez.
- La venta número 8 tiene cantidad cero. Se conserva en los datos originales,
  pero no cuenta como venta válida para calcular el ticket promedio.
- Los nombres de ciudad tienen diferencias de mayúsculas y espacios.
  Se conservan en `datos.js` y se normalizan al agrupar: se quitan espacios
  sobrantes y se comparan en minúsculas.
- Una venta con cantidad cero aporta cero al total vendido y cero unidades.
- Los cálculos con una colección vacía devuelven cero; la venta mayor devuelve
  `null`. Así se evita generar `NaN` o inventar un registro inexistente.


## Pseudocódigo.

1. Iniciar total vendido, unidades y cantidad de ventas válidas en cero.
2. Iniciar la venta mayor como inexistente.
3. Recorrer cada venta.
4. Calcular el valor de la venta multiplicando cantidad por precio.
5. Acumular valor y unidades.
6. Contar la venta si su cantidad es mayor que cero.
7. Guardar el registro completo si tiene el mayor valor hasta el momento.
8. Si no hay ventas válidas, devolver ticket promedio cero.
9. Si no hay registros, devolver venta mayor `null`.

## Pseudocódigo: ventas por ciudad

1. Iniciar un objeto vacío de totales.
2. Recorrer cada venta.
3. Quitar espacios sobrantes y pasar la ciudad a minúsculas.
4. Sumar el valor de la venta al total de esa ciudad.
5. Devolver el objeto de totales.

## Pseudocódigo: top de productos

1. Sumar el valor vendido para cada producto.
2. Convertir el objeto de totales en pares de producto y valor.
3. Ordenar los pares de mayor a menor valor.
4. Tomar los primeros tres productos.

## Trazas de ejemplo

Con los datos de ejemplo incluidos:

- Total vendido: `985000` COP.
- Unidades: `24`.
- Cantidad de ventas con unidades mayores que cero: `11`.
- Ticket promedio: `985000 / 11 = 89545.45...` COP.
- Venta más grande: venta 4, `Geisha`, `2 × 84000 = 168000` COP.
- La venta 8 tiene cantidad cero; su valor es cero.
- Las variantes `Medellín`, `medellín ` y `medellín` se agrupan juntas.
- Las variantes `Bogotá`, `BOGOTÁ` y ` Bogotá ` se agrupan juntas.

## Errores depurados

### 1. `reduce` sin valor inicial

- **Reproducción:** se sumó el valor de cada venta con `reduce` sin entregar
  un valor inicial.
- **Hipótesis:** el primer elemento se estaba usando como acumulador; ese
  elemento es un objeto de venta, no un número.
- **Corrección:** usar `0` como valor inicial del acumulador.
- **Verificación:** comparar el total de `reduce` con el calculado usando
  ciclos en `verificar.js`.

### 2. Ciudades duplicadas y ticket promedio `NaN`

- **Reproducción:** agrupar ciudades usando el texto original y calcular el
  promedio cuando no hay ventas.
- **Hipótesis:** espacios y diferencias de mayúsculas crean claves distintas;
  dividir por cero produce `NaN`.
- **Corrección:** normalizar ciudades antes de agrupar y devolver cero cuando
  no haya ventas válidas.
- **Verificación:** ejecutar las comparaciones y el reporte para una fecha con
  ventas y otra sin ventas.

## Pruebas

![alt text](image.png)
![alt text](image-1.png)

## Predicciones antes de medir del día 2 Semana 1.

| Función           | Complejidad esperada | Si n × 10 |
|-------------------|----------------------|-----------|
| `totalVendido`    | O(n)                 | ×10       |
| `ventaMayor`     | O(n)                 | ×10       |
| `totalPorCiudad` | O(n²) en el peor caso | Hasta ×100 |
| `primeraVenta`   | O(1)                 | ×1        |

## Prueba del archivo medir.js.
![alt text](image-2.png)

## Comparación entre la función primeraVenta y las demás.
La función primeraVenta es una función de complejidad O(1), es decir, que en un solo paso se accede a un valor y ese será el único que ocupe espacio en memoria, por el contrario las funciones totalVendido y ventaMayor son funciones de complejidad O(n), es decir que es líneal y en el peor de los casos (al momento de ejecutar fueron todas las funciones) se tiene que pasar por todos los valores y todos ocuparán un espacio en memoria, finalmente totalPorCiudad como función de complejidad O(n^2) es una función mucho más extensa y que toma mucho más tiempo y recursos, debido a que su crecimiento es exponencial la cantidad de memoria se va multiplicando por 2, es decir que si son 10 datos entonces 10x10 = 100 y esa sería la cantidad de espacio que ocupará en memoria, cuan más grande sea la cantidad de datos, mayor espacio ocupará.

## Comparación entre mi predicción y los resultados.
Realmente mi predicción fue lo que ocurrió, se pudo evidenciar que al momento de ejecutar el código, cada función tuvo su crecimiento en la parte de los ciclos dependiendo de su complejidad, la función totalPorCiudad porque primero se debe hacer la discriminación por ciudad y luego teniendo en cuenta eso, se tiene que hacer las operaciones del total teniendo en cuenta la discriminación hecha.

