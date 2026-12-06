# Informe de Rendimiento — Motor de Analítica Café Origen v1.0

## Comparación v0.1 vs. v1.0

| Versión | 10.000 ventas | 100.000 ventas | Cumple límite del marketplace (< 5 s) |
| :--- | ---: | ---: | :---: |
| **v0.1** (con `clientesRecurrentes` original `O(n²)`) | 308,73 ms | ~24–30 s *(hasta ~1 min según equipo)* | No |
| **v1.0** (todo optimizado + análisis nuevos) | **14,72 ms** | **97,22 ms** (~0,1 s) | **Sí** |

En `v1.0` el reporte completo (incluyendo los nuevos análisis comerciales de combos, producto estrella, cupón y mejor semana) corre más de **20 veces más rápido** con 10.000 ventas y más de **240 veces más rápido** con 100.000 ventas. Ninguna función del reporte final es `O(n²)`.

## Tabla de complejidad y mediciones (v0.2 y funciones nuevas v1.0)

| Función | Qué hace | Complejidad temporal | Complejidad espacial | Justificación basada en el código | Con 10.000 ventas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `valorVenta(v)` | Calcula `cantidad * precio` de una venta. | `O(1)` | `O(1)` | Una multiplicación directa sin ciclos ni arreglos nuevos. | `< 0.1 ms` (1 op) |
| `normalizar(texto)` | Limpia espacios, pasa a minúsculas y quita tildes. | `O(1)` | `O(1)` | Opera sobre nombres cortos de ciudad (longitud acotada). | `< 0.3 ms` (1 op) |
| `primeraVenta(ventas)` | Retorna `ventas[0]`. | `O(1)` | `O(1)` | Acceso directo por índice; no recorre el arreglo. | `< 0.1 ms` (1 op) |
| `totalVendido(ventas)` | Suma el valor total de las ventas. | `O(n)` | `O(1)` | Un ciclo `for...of` que visita cada elemento una vez; solo usa el acumulador `total`. | `2.27 ms` (10.000 ops) |
| `ventaMayor(ventas)` | Encuentra la venta de mayor valor. | `O(n)` | `O(1)` | Un ciclo que visita y compara cada venta (`2n` → `O(n)`); solo guarda referencias `mayor` y `maxValor`. | `0.75 ms` (20.000 ops) |
| `totalPorCiudad(ventas)` | Agrupa y suma ventas por ciudad normalizada. | `O(n)` | `O(c)` / `O(n)` peor caso | Recorre `n` ventas una vez. Guarda una clave por ciudad distinta (`c`); con catálogo fijo es pequeño, pero si todas difieren crece con `n`. | `13.24 ms` (10.000 ops) |
| `topProductosPorValor(ventas)` | Suma por producto, ordena y devuelve el top 3. | `O(n + p log p)` (`O(n)` con catálogo fijo) | `O(p)` / `O(n)` peor caso | Recorre `n` ventas y luego crea y ordena `Object.entries()` de tamaño `p` (productos distintos). | `1.62 ms` |
| `totalCiudadCadena(ventas, ciudad)` | Total por ciudad con `map.filter.map.reduce`. | `O(n)` | `O(n)` | Hace 4 recorridos (`O(4n)` → `O(n)`) y crea 3 arreglos intermedios nuevos en memoria. | `7.16 ms` (4 recorridos, 3 arreglos) |
| `totalCiudadUnaPasada(ventas, ciudad)` | Total por ciudad en un ciclo `for...of` *(oficial v0.2)*. | `O(n)` | `O(1)` | Recorre el arreglo una sola vez y solo mantiene un acumulador numérico `total`. | `7.27 ms` (1 recorrido, 0 arreglos) |
| `clientesRecurrentes(ventas)` | Lista clientes que compraron más de una vez *(v0.1/v0.2, reemplazada)*. | `O(n²)` | `O(k)` / `O(n)` peor caso | Dos ciclos anidados (`n(n-1)/2` comparaciones). El `&&` corta antes de `includes()` cuando no coinciden, manteniendo `O(n²)`. | `958.24 ms` |
| `clientesRecurrentesSet(ventas)` | Lista clientes recurrentes usando dos `Set` *(oficial v1.0)*. | `O(n)` | `O(n)` | Un solo recorrido; consultar y agregar en `Set` es `O(1)` promedio. | `1.60 ms` (`19.11 ms` en 100k) |
| `comprasPorCliente(ventas)` | Cuenta cuántas compras hizo cada cliente con un `Map`. | `O(n)` | `O(n)` | Un recorrido lineal actualizando el conteo en `O(1)` promedio. | `< 1 ms` |
| `clientesRecurrentesMap(ventas)` | Filtra clientes con más de una compra a partir del `Map`. | `O(n)` | `O(n)` | Recorre las ventas una vez para contar y luego las entradas del `Map`. | `0.85 ms` (`5.21 ms` en 100k) |
| `comboRegaloBruta(catalogo, valor)` | Busca dos productos que sumen `valor` probando todos los pares. | `O(n²)` | `O(1)` | Dos ciclos anidados sobre el catálogo (solo de referencia). | — |
| `comboRegalo(catalogo, valor)` | Busca el complemento `valor - precio` en un `Map` *(oficial v1.0)*. | `O(n)` | `O(n)` | Recorre el catálogo una sola vez; pregunta antes de guardar para no repetir producto. | `< 0.1 ms` |
| `productoEstrellaPorCiudad(ventas)` | Encuentra el producto más vendido en cada ciudad. | `O(n)` | `O(n)` peor caso | Un `Map` por ciudad para contar apariciones y un recorrido corto para elegir el mayor. | `< 5 ms` |
| `primerClienteUnico(ventas)` | Primer cliente (en orden) que compró una sola vez. | `O(n)` | `O(n)` | Dos recorridos lineales: contar con `Map` y buscar el primero con conteo `1`. | `< 2 ms` |
| `mejorSemanaBruta(dias, k)` | Mejor racha de `k` días sumando cada bloque desde cero. | `O(n · k)` | `O(1)` | Por cada inicio suma `k` elementos desde cero (solo de referencia). | `4.82 ms` *(100k días, k=7)* |
| `mejorSemana(dias, k)` | Mejor racha de `k` días con ventana deslizante *(oficial v1.0)*. | `O(n)` | `O(1)` | Suma el día que entra y resta el que sale en cada paso. | `0.83 ms` *(100k días, k=7)* |
| `parMasCercano(precios, presupuesto)` | Dos productos que más se acercan al presupuesto sin pasarlo. | `O(n log n)` | `O(n)` | Ordena una copia del catálogo (`O(n log n)`) y luego usa dos punteros (`O(n)`). | `< 0.1 ms` |

## Proyección (1.000.000 de ventas)

Calculada escalando desde las mediciones reales con `n = 10.000` (y desde `n = 16.000` = `2.321,36 ms` del MiniReto 6 para `clientesRecurrentes`):

- **Funciones `O(1)`** (`valorVenta`, `normalizar`, `primeraVenta`): factor `×1` → **`< 0.1 ms`** (instantáneo).
- **Funciones `O(n)`** (`totalVendido`, `ventaMayor`, `totalPorCiudad`, `topProductosPorValor`, `totalCiudadUnaPasada`, `totalCiudadCadena`): al pasar de `10.000` a `1.000.000`, `n` crece `×100`, por lo que tardarían entre **`75 ms` y `1.32 s`** (`totalCiudadCadena` además asignaría ~3 millones de elementos intermedios en memoria).
- **Función `O(n²)`** (`clientesRecurrentes`): de `16.000` a `1.000.000`, `n` crece `×62.5`; al cuadrado (`62.5² = 3.906,25`), `2.321,36 ms × 3.906,25` ≈ **`9.068 s` (~2.52 horas)**.

## Riesgos

Ordenados de mayor a menor riesgo según crecimiento en tiempo (`Big O`), presión en memoria RAM limitada y bloqueo del servidor:

1. **Riesgo crítico — `clientesRecurrentes` (`O(n²)` tiempo, `O(n)` espacio):** Con volúmenes anuales tardará horas y congelará el servidor; además incluye el costo oculto de `recurrentes.includes()`.
2. **Riesgo medio-alto — `totalCiudadCadena` (`O(n)` tiempo, `O(n)` espacio):** Aunque en tiempo es lineal, los 3 arreglos intermedios saturan la memoria en servidores restringidos (ya mitigado dejando `totalCiudadUnaPasada` en v0.2).
3. **Riesgo bajo-medio — `topProductosPorValor` y `totalPorCiudad`:** Seguros con 4 ciudades y 5 productos, pero su memoria crecería si el marketplace agregara miles de productos o ciudades distintas.
4. **Riesgo bajo — `totalVendido`, `ventaMayor`, `totalCiudadUnaPasada`:** Tiempo lineal `O(n)` y memoria constante `O(1)`.
5. **Riesgo nulo — `primeraVenta`, `valorVenta`, `normalizar`:** Tiempo y memoria constantes `O(1)`.

## Plan de optimización (ejecutado en v1.0)

- **¿Qué trabajo se repetía?** Por cada venta `i`, el ciclo interno `j` volvía a recorrer todas las ventas restantes para buscar si el cliente reaparecía, y luego `recurrentes.includes()` recorría el arreglo de salida.
- **¿Cómo se resolvió en v1.0?** Se implementaron `clientesRecurrentesSet` y `clientesRecurrentesMap` en `src/optimizadas.js`, pasando de `O(n²)` a `O(n)` (de ~24–60 s a ~19 ms con 100.000 ventas). Además se sumaron los análisis comerciales en tiempo lineal (`Map`, ventana deslizante y dos punteros) integrados en `src/reporte.js`.