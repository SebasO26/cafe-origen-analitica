# Café Origen Analytica v1.0

Motor de analítica de ventas en JavaScript (Node.js) para **Café Origen**. Calcula indicadores clave, agrupa ventas por ciudad y producto, detecta clientes recurrentes y responde preguntas comerciales en menos de un segundo incluso con `100.000` ventas.

## Requisitos

- Node.js (v18 o superior)
- Una terminal

## Cómo ejecutar

Desde la raíz del proyecto:

```bash
# Reporte completo v1.0 con los datos reales del Día 1
node src/reporte.js

# Reporte completo v1.0 con 100.000 ventas generadas
node src/reporte.js 100000

# Verificaciones de consistencia (ciclos vs. métodos y casos borde)
node src/verificar.js

# Pruebas y mediciones de las funciones optimizadas (MiniRetos 9, 10 y 11)
node src/optimizadas.js
```

## Preguntas que responde el motor

1. **Resumen general:** total vendido, unidades vendidas, ticket promedio (sin contar ventas con cantidad 0) y la venta más grande.
2. **Ventas por ciudad:** cuánto se vendió en cada ciudad, unificando diferencias de mayúsculas y espacios.
3. **Top 3 productos por valor:** cuáles son los tres productos que más dinero generan.
4. **Clientes recurrentes:** qué clientes compraron más de una vez (en tiempo lineal con `Set`/`Map`).
5. **Producto estrella por ciudad:** qué producto aparece más veces en cada ciudad (en empate gana el que apareció primero).
6. **Combos y promociones:**
   - Dos productos distintos del catálogo que sumen exactamente una tarjeta regalo de `$87.000`.
   - Dos productos corporativos cuya suma sea la más cercana posible a `$100.000` sin pasarse.
   - El primer cliente que compró una sola vez para enviarle un cupón de regreso.
7. **Mejor semana de septiembre:** los 7 días seguidos con mayores ventas usando ventana deslizante.

## Estructura del proyecto

```text
cafe-origen-analitica/
├── src/
│   ├── datos.js         # Datos reales del Día 1 (12 ventas con casos borde)
│   ├── catalogo.js      # Catálogo de productos y precios de Café Origen
│   ├── analitica.js     # Funciones base (ciclos, métodos y mediciones)
│   ├── generador.js     # Generador de n ventas de prueba
│   ├── optimizadas.js   # Funciones optimizadas (Set, Map, ventana deslizante, dos punteros)
│   ├── reporte.js       # Reporte final v1.0 por consola (acepta n por parámetro)
│   ├── totalCiudad.js   # Comparativa cadena de métodos vs. una pasada
│   ├── medir.js         # Script de medición de operaciones y tiempos
│   ├── explorar.js      # Exploración inicial de los datos
│   └── verificar.js     # Pruebas automáticas de consistencia
├── rendimiento.md       # Complejidades, proyecciones y comparación v0.1 vs. v1.0
├── bitacora.md          # Bitácora completa de los 12 MiniRetos de la semana
└── README.md            # Documentación del producto
```
