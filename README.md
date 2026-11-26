# Café Origen Analytica

Versión 0.1 de un motor sencillo de analítica de ventas hecho en JavaScript.
El proyecto calcula resúmenes de ventas, agrupa datos por ciudad y producto,
y obtiene un ranking de los productos con más ingresos.

## Estructura

```
.
├── src/
│   ├── datos.js
│   ├── analitica.js
│   ├── explorar.js
│   ├── verificar.js
│   └── armaReporte.js
├── bitacora.md
└── readme.md
```

Requisitos
Node.js
Una terminal
Cómo ejecutar
Desde la raíz del proyecto:

node src/explorar.js
node src/verificar.js
node src/armaReporte.js
Qué calcula
Total vendido.
Total de unidades.
Registro de la venta más grande.
Ticket promedio de las ventas con cantidad mayor que cero.
Ingresos agrupados por ciudad.
Unidades agrupadas por producto.
Los tres productos con más ingresos.
El análisis tiene una versión con ciclos y otra con métodos de arreglos. verificar.js compara sus resultados.

Casos de datos contemplados
Clientes que aparecen en más de una venta.
Cantidad igual a cero.
Ciudades con diferencias de mayúsculas o espacios.
Arreglo vacío.
Día seleccionado sin ventas.
Ejemplo con los datos de muestra
Para 2025-05-01, los valores principales son:

Ventas registradas: 12.
Total vendido: 985.000 COP.
Unidades: 24.
Ticket promedio aproximado: 89.545 COP.
Venta más grande: Geisha, 168.000 COP.
Para 2025-05-02, no hay ventas. El reporte muestra ceros y mensajes de “no hay ventas”; no genera NaN.

Datos
src/datos.js contiene datos de muestra porque la grabación explica los problemas de la tabla pero no incluye todos sus registros. Para la entrega, reemplazar esos datos con la tabla proporcionada por el curso, conservando los errores originales para que el programa pueda analizarlos.