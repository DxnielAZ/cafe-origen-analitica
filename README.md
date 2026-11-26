# Café Origen Analítica

## Descripción

Café Origen Analítica es un proyecto desarrollado en JavaScript que permite procesar y analizar datos de ventas de una cafetería. Su objetivo es transformar los registros de ventas en información útil para conocer el desempeño del negocio, identificar los productos más vendidos y comprender el comportamiento de los clientes.

El proyecto funciona desde la terminal y permite trabajar tanto con una muestra de ventas como con datos generados automáticamente para evaluar el rendimiento de los algoritmos.

## Funcionalidades

- Cálculo del total vendido, unidades vendidas, ticket promedio y venta de mayor valor.
- Análisis de ventas por ciudad, producto y fecha.
- Identificación de clientes recurrentes y productos destacados por ciudad.
- Búsqueda de combinaciones de productos según un presupuesto.
- Identificación de la mejor semana de ventas.
- Generación de reportes y comparación del rendimiento de diferentes algoritmos.

## Tecnologías utilizadas

- **JavaScript:** procesamiento de datos, funciones y algoritmos.
- **Node.js:** ejecución del programa desde la terminal.
- **Markdown:** documentación del proyecto.

Se utilizan ciclos, métodos de arreglos como `map`, `filter` y `reduce`, estructuras de datos como `Set` y `Map`, y técnicas de optimización como ventana deslizante y dos punteros.

## Cómo ejecutar el proyecto

Es necesario tener Node.js instalado. Desde la terminal, ubicada en la carpeta raíz del proyecto, ejecuta cualquiera de los siguientes comandos:

| Comando | Descripción |
|---|---|
| `node src/reporte.js` | Genera el reporte con los datos originales. |
| `node src/reporte.js 10000` | Genera un reporte con 10.000 ventas simuladas. |
| `node src/explorar.js` | Muestra los datos originales. |
| `node src/verificar.js` | Compara y verifica los resultados de las funciones. |
| `node src/medir.js` | Ejecuta las mediciones de rendimiento. |

No es necesario instalar dependencias externas. Los resultados de los datos simulados y los tiempos de ejecución pueden variar.

## Documentación

- `RENDIMIENTO.md`: análisis de complejidad, mediciones y optimización de los algoritmos.
- `bitacora.md`: registro del proceso de desarrollo, las dificultades encontradas y resueltas. 
