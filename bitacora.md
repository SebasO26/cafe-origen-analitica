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

## MiniReto 6 — El reporte que se volvió lento

### 1. Verificación con datos del Día 1
Con las 12 ventas del Día 1, `clientesRecurrentes(ventas)` devuelve correctamente: `['C01', 'C02', 'C03']`.

### 2. Traza con 5 ventas y generalización
La función tiene dos ciclos anidados: primero recorre las ventas con `i` y luego vuelve a recorrerlas con `j = i + 1`, de modo que nunca compara una venta consigo misma sino únicamente con las siguientes:

- `i = 0` → compara con `j = 1, 2, 3, 4` (**4** comparaciones)
- `i = 1` → compara con `j = 2, 3, 4` (**3** comparaciones)
- `i = 2` → compara con `j = 3, 4` (**2** comparaciones)
- `i = 3` → compara con `j = 4` (**1** comparación)
- `i = 4` → no entra al ciclo interno (**0** comparaciones)

- **Total con 5 ventas:** `4 + 3 + 2 + 1 = 10` comparaciones.
- **Generalización para `n` ventas:** `n × (n - 1) / 2` comparaciones, lo que corresponde a una complejidad **`O(n²)`**.

### 3. Medición de rendimiento de `medirRecurrentes()`

| Cantidad de registros (`n`) | Tiempo de ejecución (ms) | Incremento respecto a la medición anterior |
| --------------------------: | -----------------------: | -----------------------------------------: |
| 1.000                       | 3.751 ms                 | —                                          |
| 2.000                       | 11.279 ms                | 3,01 veces                                 |
| 4.000                       | 32.138 ms                | 2,85 veces                                 |
| 8.000                       | 146.706 ms               | 4,56 veces                                 |
| 16.000                      | 605.324 ms               | 4,13 veces                                 |

*(Pruebas ejecutadas en computador personal; en equipos de menor hardware los tiempos absolutos serán mayores, aunque la proporción de crecimiento se mantiene).*

### 4. Análisis del crecimiento al duplicar `n`
Al duplicar los datos, el tiempo muestra un **crecimiento cuadrático** (en los tamaños grandes de `4.000 → 8.000 → 16.000` sube aproximadamente **×4** cada vez: `4,56×` y `4,13×`). Esto concuerda directamente con la complejidad `O(n²)`, ya que al multiplicar `n` por `2`, las comparaciones se multiplican por `2² = 4`. En las muestras más pequeñas (`1.000` a `4.000`) el factor ronda `~3×` por el poco volumen de trabajo inicial, el calentamiento del motor JS y la aleatoriedad de `generarVentas()`, que puede variar cuántos clientes repetidos aparecen.

### 5. Estimación calculada para 100.000 y 1.000.000 de ventas
Tomando como base la medición real de `16.000` registros (`605.324 ms`) y aplicando el crecimiento cuadrático `(N / 16.000)²`:

- **Para `100.000` ventas:**
  - Factor de escala: `(100.000 / 16.000)² = 6,25² = 39,0625`
  - Estimado: `605.324 ms × 39,0625 ≈ 23.645 ms` (**~23,6 segundos** en este equipo; al ser menor a 2 minutos se puede validar su ejecución, y en equipos menos potentes puede acercarse al minuto).
- **Para `1.000.000` de ventas:**
  - Factor de escala: `(1.000.000 / 16.000)² = 62,5² = 3.906,25`
  - Estimado: `605.324 ms × 3.906,25 ≈ 2.364.547 ms` (**~39,4 minutos** en este equipo; en hardware más modesto superaría fácilmente la hora).

### 6. Costo oculto: `recurrentes.includes()`
`recurrentes.includes()` también recorre un arreglo de manera lineal (`O(k)`) para verificar si el cliente ya fue agregado. Su impacto depende de cuántos clientes tengan compras repetidas, cuántos elementos termine guardando `recurrentes` y cuántas veces se cumpla la coincidencia `ventas[i].cliente === ventas[j].cliente`. Aunque el operador `&&` evita ejecutar `includes()` cuando no hay coincidencia (manteniendo el comportamiento típico en `O(n²)`), en el **peor caso** —si el arreglo `recurrentes` crece proporcionalmente a `n` y se evalúa muchas veces— la complejidad teórica puede degradarse hasta **`O(n³)`**.

### 7. Conclusión para la gerente
> El reporte de clientes recurrentes se vuelve lento porque revisa cada factura comparándola contra todas las demás del año para encontrar clientes repetidos. Con pocos datos tarda menos de un segundo (con 16.000 ventas tardó ~0,6 segundos en estas pruebas), pero por la forma en que compara, cada vez que las ventas se duplican el trabajo se cuadruplica. Al proyectarlo a un millón de ventas anuales, ese mismo reporte pasaría de décimas de segundo a cerca de 40 minutos (o más de una hora según el equipo), bloqueando el sistema y retrasando las decisiones del negocio. Por eso es necesario optimizarlo en la próxima versión.

## MiniReto 7 — Tiempo, memoria y cadenas de métodos

### 1. Comprobación con 10.000 ventas (`node src/totalCiudad.js`)
- `totalCiudadCadena(ventas, 'Medellín')`: 211.318.000 (14.955 ms) *(pon tu resultado)*
- `totalCiudadUnaPasada(ventas, 'Medellín')`: 211.318.000 (7.932 ms) *(pon tu resultado)*
- `sonIguales`: `true`

### 2. Recorridos, arreglos intermedios y Big O

| Versión | Recorridos completos | Arreglos nuevos creados | Tiempo | Espacio |
| :--- | :---: | :---: | :---: | :---: |
| `totalCiudadCadena` | 4 (`map` + `filter` + `map` + `reduce`) | 3 (copia en primer `map`, resultado de `filter`, resultado del segundo `map`) | `O(n)` | `O(n)` |
| `totalCiudadUnaPasada` | 1 (`for...of`) | 0 (solo usa la variable `total`) | `O(n)` | `O(1)` |

### 3. ¿Por qué `O(4n)` se simplifica a `O(n)`?
Big O mide la tasa de crecimiento cuando `n` crece mucho, no el conteo exacto de pasadas. Por reglas de simplificación se eliminan las constantes multiplicativas (`4 * n` → `n`), ya que tanto `n` como `4n` crecen en línea recta (si `n` se multiplica por 10, ambos crecen ×10). Sin embargo, en memoria la diferencia sí cambia de orden: `O(n)` frente a `O(1)`.

### 4. Clasificación espacial de todas las funciones del motor
- **Memoria adicional constante `O(1)`:** `valorVenta`, `normalizar`, `primeraVenta`, `totalVendido`, `ventaMayor`, `totalCiudadUnaPasada`.
- **Memoria proporcional a categorías / datos `O(categorías)` u `O(n)`:**
  - `totalCiudadCadena`: `O(n)` (crea 3 arreglos nuevos en memoria).
  - `clientesRecurrentes`: `O(n)` en el peor caso (el arreglo `recurrentes` puede guardar hasta `n/2` clientes).
  - `totalPorCiudad`: `O(c)` (guarda 1 propiedad por cada ciudad distinta; casi constante con 4 ciudades fijas, pero `O(n)` si cada venta trajera una ciudad distinta).
  - `topProductosPorValor`: `O(p)` (acumulador por producto + arreglo de `Object.entries()` y `.sort()`; acotado con 5 productos fijos, `O(n)` si todos fueran únicos).

### 5. Decisión final para el motor
Se deja **`totalCiudadUnaPasada`**. Aunque `totalCiudadCadena` se lee de forma declarativa, el marketplace correrá en un servidor con memoria limitada; crear 3 arreglos intermedios (y clonar cada objeto venta en el primer `.map`) desperdicia RAM y presiona al recolector de basura. `totalCiudadUnaPasada` sigue siendo clara y mantiene la memoria adicional en `O(1)`.

## MiniReto 9 — Clientes recurrentes en tiempo lineal

### 1. Método de resolución (6 pasos)

1. **Entender:**
   - **Entrada:** un arreglo `ventas` donde cada objeto tiene la propiedad `cliente`.
   - **Salida:** un arreglo con los identificadores de los clientes que aparecen más de una vez, sin repetirlos.
   - **Restricciones:** debe procesar `100.000` ventas en menos de 1 segundo.
2. **Ejemplos y casos borde:**
   - Datos del Día 1 (12 ventas): `C01`, `C02` y `C03` compraron más de una vez → `['C01', 'C02', 'C03']`.
   - Arreglo vacío `[]` → devuelve `[]`.
   - Ningún cliente repetido → devuelve `[]`.
   - Un cliente con 3 o más compras (como `C01`) → aparece una sola vez en el resultado.
3. **Fuerza bruta:**
   - La versión original (`clientesRecurrentes` en `src/analitica.js`) compara cada venta con todas las siguientes usando dos ciclos anidados y luego revisa `recurrentes.includes()`.
   - Complejidad: **`O(n²)`** en tiempo. El trabajo repetido es volver a recorrer todo el arreglo por cada venta para preguntar si ese cliente ya apareció.
4. **Optimizar:**
   - En lugar de volver a buscar en todo el arreglo, se anota cada cliente que ya pasó en un `Set` (o en un `Map` que cuente sus compras). Preguntar si un cliente ya está en un `Set` o `Map` toma tiempo constante **`O(1)`** en promedio, así que todo se resuelve en un solo recorrido **`O(n)`**.
5. **Implementar:**
   - En `src/optimizadas.js` se crearon `clientesRecurrentesSet(ventas)` (con dos `Set`: `vistos` y `recurrentes`), `comprasPorCliente(ventas)` (con un `Map` que cuenta las compras por cliente) y `clientesRecurrentesMap(ventas)` (filtra quienes tienen más de 1 compra).
6. **Probar:**
   - Se compararon las tres versiones (original, `Set` y `Map`) ordenando los resultados antes de compararlos, ya que el orden en que aparece cada cliente cambia según el momento en que se detecta repetido (la original lo agrega al encontrar su primera pareja y el `Set` al ver su segunda compra).
   - **Día 1:** todas devolvieron `['C01', 'C02', 'C03']`.
   - **5.000 ventas generadas:** las tres devolvieron exactamente los mismos `1.336` clientes recurrentes.

### 2. Tabla comparativa de tiempos

| Cantidad de ventas (`n`) | Original `O(n²)` | Con `Set` `O(n)` | Con `Map` `O(n)` |
| ---: | ---: | ---: | ---: |
| 1.000 | 3,08 ms | 0,17 ms | 0,16 ms |
| 10.000 | 225,43 ms | 1,60 ms | 0,85 ms |
| 100.000 | Omitida (~22 s – 1 min estimado) | 19,11 ms | 5,21 ms |

Mientras la versión original crece de forma cuadrática (de `1.000` a `10.000` sube más de 70 veces), las versiones con `Set` y `Map` crecen de manera lineal y procesan `100.000` ventas en menos de 20 milisegundos, cumpliendo con creces el límite de menos de 1 segundo del marketplace.

### 3. Intercambio entre tiempo y memoria
Para bajar el tiempo de **`O(n²)`** a **`O(n)`**, la nueva solución usa más memoria: **`O(n)`** en espacio adicional, porque el `Set` (o el `Map`) guarda hasta un registro por cada cliente distinto que aparece en las ventas. Es un intercambio muy conveniente en este caso: guardar esa lista ocupa pocos megabytes en memoria, mientras que ahorra decenas de segundos o minutos de ejecución.

## MiniReto 10 — Combos de regalo y frecuencias

### 1. Catálogo y `comboRegalo` (fuerza bruta vs. `Map`)
Se creó `src/catalogo.js` con los 8 productos del catálogo y sus precios.

- **Fuerza bruta (`comboRegaloBruta`):** compara todos los pares posibles con dos ciclos anidados (`i` y `j = i + 1`). Su complejidad es **`O(n²)`** en tiempo y `O(1)` en memoria.
- **Versión optimizada (`comboRegalo` con `Map`):** recorre el catálogo **una sola vez**. Para cada producto calcula cuánto falta (`falta = valor - precio`), pregunta si ese precio ya está en `vistos` y **solo después** guarda el producto actual. Preguntar antes de guardar evita que un producto se empareje consigo mismo (por ejemplo, con `$84.000`, `Origen Huila 500 g` de `$42.000` no se repite dos veces y devuelve `null`).

**Traza de `comboRegalo(catalogo, 87000)`:**

| Paso | Producto | Precio | `falta = 87.000 - precio` | ¿Está en `vistos`? | Acción |
| :---: | :--- | ---: | ---: | :---: | :--- |
| 1 | Origen Nariño 250 g | 26.000 | 61.000 | No | Guardar `26.000` |
| 2 | Origen Huila 500 g | 42.000 | 45.000 | No | Guardar `42.000` |
| 3 | Origen Sierra 500 g | 45.000 | 42.000 | **Sí** (`Origen Huila 500 g`) | Devuelve `[Origen Huila 500 g, Origen Sierra 500 g]` |

**Pruebas realizadas (ambas versiones coinciden):**
- `$87.000` → `Origen Huila 500 g` + `Origen Sierra 500 g`
- `$61.000` → `Origen Nariño 250 g` + `Taza de cerámica` (`26.000 + 35.000`)
- `$84.000` → `null` (evita emparejar el mismo producto dos veces)
- `$50.000` → `null` (sin combinación posible)

### 2. Frecuencias: `productoEstrellaPorCiudad` y `primerClienteUnico`
- **`productoEstrellaPorCiudad(ventas)`:** normaliza la ciudad (para juntar `Medellín` y `medellín`) y lleva un `Map` de frecuencias por ciudad.
  - **Regla de desempate:** en caso de empate (como en Cali con los datos del Día 1), **gana el producto que apareció primero** en las ventas (al comparar con `>` estricto).
  - **Resultado Día 1:** Medellín → `Origen Huila 500 g`, Bogotá → `Origen Nariño 250 g`, Cali → `Prensa francesa`, Pereira → `Origen Huila 500 g`. Con arreglo vacío `[]` devuelve `{}`.
- **`primerClienteUnico(ventas)`:** hace dos recorridos: el primero cuenta compras por cliente usando `comprasPorCliente(ventas)` (`Map`), y el segundo recorre las ventas en orden para devolver el primer cliente con conteo igual a `1`.
  - **Resultado Día 1:** `C04` (y `null` si no hay ventas o todos son recurrentes).

### 3. Complejidad de las tres funciones
- **`comboRegalo`:** **`O(n)`** en tiempo (recorre el catálogo una sola vez y cada consulta/inserción en el `Map` es `O(1)` promedio) y **`O(n)`** en memoria.
- **`productoEstrellaPorCiudad`:** **`O(n)`** en tiempo (recorre todas las ventas una vez para contar y luego recorre los productos distintos de cada ciudad, que nunca superan `n`) y **`O(n)`** en memoria en el peor caso.
- **`primerClienteUnico`:** **`O(n)`** en tiempo (dos recorridos lineales secuenciales: `O(n + n)` → `O(n)`) y **`O(n)`** en memoria por el `Map` de conteos.

## MiniReto 11 — La mejor racha y el presupuesto exacto

### 1. Mejor semana: fuerza bruta vs. ventana deslizante
- **Fuerza bruta (`mejorSemanaBruta`):** para cada día de inicio suma desde cero los `k` días siguientes. Complejidad **`O(n · k)`** en tiempo y `O(1)` en memoria.
- **Ventana deslizante (`mejorSemana`):** suma los primeros `k` días una sola vez y en cada paso suma el día que entra y resta el día que sale. Si `k <= 0` o `k > dias.length`, devuelve `null`.

**Tres primeras posiciones de la ventana en septiembre (`k = 7`, en miles de pesos):**

```text
Posición 1 (días 1 al 7): [320, 410, 280, 390, 510, 620, 700] -> Total = 3.230
Posición 2 (días 2 al 8): [410, 280, 390, 510, 620, 700, 300] -> 3.230 + 300 - 320 = 3.210
Posición 3 (días 3 al 9): [280, 390, 510, 620, 700, 300, 290] -> 3.210 + 290 - 410 = 3.090
```

- **Mejor semana de septiembre:** inicia en el **día 24** (del 24 al 30 de septiembre) con un total de **`3.670` miles (`$3.670.000`)**. Ambas versiones coinciden.

**Comparación con 100.000 días al azar (ambas coinciden):**

| Tamaño de ventana (`k`) | Fuerza bruta `O(n · k)` | Ventana deslizante `O(n)` |
| ---: | ---: | ---: |
| `k = 7` | 4,82 ms | 0,83 ms |
| `k = 365` | 27,68 ms | 0,15 ms |

### 2. Presupuesto exacto con dos punteros (`parMasCercano`)
Primero se ordena una copia del catálogo por precio de menor a mayor:
`Filtros (18.000), Nariño (26.000), Taza (35.000), Huila 500g (42.000), Sierra (45.000), Huila 1kg (79.000), Prensa (95.000), Molino (120.000)`.

**Traza de los punteros para presupuesto `$100.000`:**

| Izquierdo (`izq`) | Derecho (`der`) | Suma | Decisión y por qué se mueve |
| :--- | :--- | ---: | :--- |
| Filtros (18.000) | Molino (120.000) | 138.000 | Se pasa de 100.000 → **baja `der`** para reducir la suma. |
| Filtros (18.000) | Prensa (95.000) | 113.000 | Se pasa de 100.000 → **baja `der`** para reducir la suma. |
| Filtros (18.000) | Huila 1 kg (79.000) | 97.000 | Cabe y es el mejor hasta ahora → se guarda y **sube `izq`** para buscar una suma aún más cercana. |
| Nariño (26.000) | Huila 1 kg (79.000) | 105.000 | Se pasa de 100.000 → **baja `der`**. |
| Nariño (26.000) | Sierra (45.000) | 71.000 | Cabe pero no mejora 97.000 → **sube `izq`**. |
| Taza (35.000) | Sierra (45.000) | 80.000 | Cabe pero no mejora 97.000 → **sube `izq`**. |
| Huila 500 g (42.000) | Sierra (45.000) | 87.000 | Cabe pero no mejora 97.000 → **sube `izq`** y los punteros se encuentran (fin). |

**Pruebas realizadas:**
- `$100.000` → `Filtros de papel x100` + `Origen Huila 1 kg` = **`$97.000`**
- `$140.000` → `Origen Sierra 500 g` + `Prensa francesa` = **`$140.000`**
- `$40.000` → **`null`** (los dos productos más económicos suman `$44.000`, superan el presupuesto).

### 3. Complejidad de las funciones
- **`mejorSemanaBruta`:** **`O(n · k)`** en tiempo (por cada una de las `n - k + 1` posiciones suma `k` elementos) y `O(1)` en memoria.
- **`mejorSemana` (ventana deslizante):** **`O(n)`** en tiempo (cada día entra a la ventana una vez y sale una vez) y **`O(1)`** en memoria.
- **`parMasCercano`:** **`O(n log n)`** en tiempo total por el ordenamiento inicial `.sort()` (el recorrido de los dos punteros solos es **`O(n)`**), y **`O(n)`** en memoria por la copia ordenada del catálogo.

## MiniReto 12 — Analítica Café Origen v1.0: lanzamiento

### 1. Integración y pruebas del reporte v1.0
Se actualizó `src/reporte.js` para integrar todas las funciones optimizadas (`clientesRecurrentesSet`, `productoEstrellaPorCiudad`, `comboRegalo`, `parMasCercano`, `primerClienteUnico` y `mejorSemana`), además de recibir el parámetro opcional `n` mediante `process.argv[2]` (`node src/reporte.js` usa los datos reales del Día 1 y `node src/reporte.js 100000` genera 100.000 ventas). Ninguna función del reporte final es `O(n²)`.

### 2. Comparación real v0.1 vs. v1.0

| Versión | 10.000 ventas | 100.000 ventas |
| :--- | ---: | ---: |
| **v0.1** (con `clientesRecurrentes` original) | 308,73 ms | ~24–30 s *(hasta ~1 min según equipo)* |
| **v1.0** (reporte completo optimizado) | 14,72 ms | **97,22 ms** (< 0,1 s) |

Con `100.000` ventas el reporte completo termina en **~97 ms**, muy por debajo del límite de 5 segundos pedido por el marketplace.

### 3. Resumen de cierre — Los 12 MiniRetos de la semana

| MiniReto | Qué se construyó | Estrategia aplicada |
| :---: | :--- | :--- |
| 1 | Repositorio y `src/datos.js` | Detección de casos borde (cantidad 0, ciudades sin normalizar, clientes repetidos). |
| 2 | Indicadores básicos con ciclos | Recorridos lineales `O(n)` y protección contra arreglos vacíos (evitar `NaN`). |
| 3 | Agrupaciones y top 3 con métodos | `filter`, `reduce`, `sort` y verificación automática en `src/verificar.js`. |
| 4 | Primer reporte por consola (`v0.1`) | Integración inicial y depuración (`reduce` con valor inicial y ciudades normalizadas). |
| 5 | Generador de datos y conteo de operaciones | Medición empírica de `O(1)` vs `O(n)` en `src/generador.js` y `src/medir.js`. |
| 6 | Diagnóstico de `clientesRecurrentes` | Traza y medición del cuello de botella `O(n²)` y costo oculto de `includes()`. |
| 7 | `totalCiudadCadena` vs. `totalCiudadUnaPasada` | Reducción de memoria de `O(n)` a `O(1)` eliminando 3 arreglos intermedios. |
| 8 | Informe `rendimiento.md` (`v0.2`) | Tabla de complejidades, proyección a 1.000.000 ventas y plan de optimización. |
| 9 | `clientesRecurrentesSet` y `comprasPorCliente` | Tabla hash (`Set`/`Map`): cambiar memoria `O(n)` por tiempo `O(n)` en lugar de `O(n²)`. |
| 10 | `src/catalogo.js`, combos y frecuencias | Patrón de complemento (`Map`) y conteo de frecuencias en `O(n)`. |
| 11 | `mejorSemana` y `parMasCercano` | Ventana deslizante `O(n)` y dos punteros sobre arreglo ordenado `O(n log n)`. |
| 12 | Lanzamiento **Café Origen v1.0** | Integración final en `src/reporte.js`, comparativa `v0.1` vs `v1.0`, `README.md` y prueba en clon limpio. |



