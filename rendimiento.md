# Informe de Rendimiento — Motor de Analítica Café Origen v0.2

## Tabla de complejidad y mediciones (10.000 ventas)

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
| `clientesRecurrentes(ventas)` | Lista clientes que compraron más de una vez. | `O(n²)` | `O(k)` / `O(n)` peor caso | Dos ciclos anidados (`n(n-1)/2` comparaciones). El `&&` corta antes de `includes()` cuando no coinciden, manteniendo `O(n²)`. | `958.24 ms` |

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

## Plan de optimización

*(Diseño propuesto para `clientesRecurrentes`, sin implementar todavía)*

- **¿Qué trabajo se repite?** Por cada venta `i`, el ciclo interno `j` vuelve a recorrer todas las ventas restantes para buscar si el cliente reaparece, y luego `recurrentes.includes()` vuelve a recorrer el arreglo de salida para evitar repetidos.
- **¿Qué información se podría guardar para no buscarla de nuevo?** Guardar un registro de **clientes ya vistos** (por ejemplo usando un `Set` de vistos y un `Set` de recurrentes, o un objeto contador `{ [cliente]: conteo }`) mientras se recorren las ventas **una sola vez**: si el cliente ya está en `vistos`, se marca como recurrente al instante en `O(1)` promedio, reduciendo la función de `O(n²)` a `O(n)` (de ~2.5 horas a menos de 1 segundo con 1.000.000 de ventas).