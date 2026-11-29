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

## Micro-reto 6:
Con 5 ventas debe hacer 10 vueltas y su complejidad es de O(n^2) debido a que son 2 ciclos anidados los que se encuentran en la función, primero debe recorrer las ventas con la variable i, luego se vuelve a recorrer las ventas pero se tiene en cuenta que j tiene que ser i + 1, el algoritmo nunca compara el valor consigo mismo, sino que siempre es con el siguiente elemento.


la función medirRecurrentes con 1000 registros se demoró 3.751 ms

con 2000 registros se demoró 11.279 (aproximadamente el triple del tiempo):

Con 4000 registros se demoró 32.138 ms, nuevamente fue casi el triple del tiempo:

Con 8000 registros se demoró 146.706 ms, ahora fue más del cuádruple del tiempo:

Con 16000 registros se demoró 605.324 ms, también fue más del cuádruple del tiempo:

## Medición de rendimiento de `medirRecurrentes()`

| Cantidad de registros | Tiempo de ejecución (ms) | Incremento respecto a la medición anterior |
|----------------------:|-------------------------:|-------------------------------------------:|
| 1.000                 | 3.751 ms                 | —                                          |
| 2.000                 | 11.279 ms                | 3,01 veces                                 |
| 4.000                 | 32.138 ms                | 2,85 veces                                 |
| 8.000                 | 146.706 ms               | 4,56 veces                                 |
| 16.000                | 605.324 ms               | 4,13 veces                                 |


Con estos datos cada vez que se duplican los datos el tiempo por lo general también tiende a tener un crecimiento exponencial en comparación al registro anterior, esto está directamente relacionado con la complejidad O(n^2) porque a mayor cantidad de datos, mayor es la cantidad de comparaciones que hace, también se debe tener en cuenta que las pruebas pueden cambiar sus tiempos constantemente debido a la función generarVentas que lo que hace que las ventas generadas sean random, favoreciendo o desfavoreciendo a la otra función en ciertos casos.

Para la función clientesRecurrentes al recibir 100000 posiblemente se demore un poco menos del minuto, algo cercano a los 50 segundos (Se debe tener en cuenta que estoy haciendo las pruebas en mi computador personal que cuenta con mejor hardware que los computadores de Riwi) y para 1 millón de ventas posiblemente si se demore alrededor de 1 hora y 20 minutos, debido a su crecimiento promedio en el tiempo de x3.

recurrentes.include recorre también un arreglo para verificar que el cliente exista, en este caso puede afectar el rendimiento dependiendo de si el cliente existe, cuántos clientes tienen compras repetidas, cuántos elementos termina almacenando la lista recurrentes y cuántas veces se ejecuta la función include().

El reporte se vuelve cada vez más lento porque, a medida que aumenta la cantidad de ventas, el sistema necesita realizar muchas más revisiones para identificar a los clientes que compran repetidamente. Esto hace que procesar grandes cantidades de información tome mucho más tiempo. Por ejemplo, con 16.000 registros el proceso tardó aproximadamente 0,6 segundos, pero al proyectarlo a un millón de registros podría tardar alrededor de 1 h.

Por esta razón, es importante optimizar el proceso para que el reporte pueda manejar grandes volúmenes de información sin afectar la productividad ni retrasar la toma de decisiones.