Rendimiento — Café Origen 

## Tabla de complejidad

Variables: n = ventas; c = ciudades; p = productos distintos; u = clientes distintos; k = coincidencias del filtro. Se supone longitud acotada de los textos y operaciones promedio de Map, Set y objetos. La columna de memoria incluye arreglos y estructuras creadas, incluso cuando se devuelven como resultado.

| Función | Tiempo | Espacio | Justificación |
|---|---|---|---|
| `valorVenta()` | O(1) | O(1) | Multiplica cantidad por precio. |
| `totalVendido()` | O(n) | O(1) | Recorre y acumula el valor. |
| `unidadesVendidas()` | O(n) | O(1) | Suma cantidades. |
| `ventaMayor()` | O(n) | O(1) | Compara cada venta con el máximo. |
| `ticketPromedio()` | O(n) | O(1) | Acumula valor y número de ventas válidas. |
| `ventasPorCiudad()` | O(n) | O(1) | Filtra lógicamente y acumula sin crear arreglos. |
| `totalVendidoM()` | O(n) | O(n) | map crea un arreglo; reduce acumula. |
| `unidadesVendidasM()` | O(n) | O(n) | map crea un arreglo; reduce acumula. |
| `ventasPorCiudadM()` | O(n) | O(k) | filter y map crean arreglos de coincidencias. |
| `totalPorCiudad()` | O(n) | O(c) | Acumula por ciudad. |
| `unidadesPorProducto()` | O(n) | O(p) | Acumula por producto. |
| `topProductosPorValor()` | O(n + p log p) | O(p) | Agrupa, convierte y ordena productos. |
| `ventasDelDia()` | O(n) | O(k) | Filtra por fecha y luego por cantidad válida. |
| `clientesRecurrentes()` | O(n² + costo de includes (O(n³) como cota superior conservadora)) | O(u) | Dos ciclos; includes busca linealmente en la salida. |
| `clientesRecurrentesSet()` | O(n) | O(u) | Dos conjuntos y consultas de costo promedio constante. |
| `comprasPorCliente()` | O(n) | O(u) | Cuenta frecuencias con Map. |
| `clientesRecurrentesMap()` | O(n) | O(u) | Construye Map y filtra sus entradas. |
| `totalCiudadCadena()` | O(n) | O(n) | Crea tres arreglos intermedios. |
| `totalCiudadUnaPasada()` | O(n) | O(1) | Normaliza, compara y acumula en un recorrido. |
| `primeraVenta()` | O(1) | O(1) | Acceso por índice. |
| `totalVendidoInstrumentado()` | O(n) | O(1) | Cuenta una visita por venta. |
| `ventaMayorInstrumentada()` | O(n) | O(1) | Realiza n−1 comparaciones para n>0. |
| `totalPorCiudadInstrumentado()` | O(n) | O(c) | Cuenta dos operaciones por venta y agrupa. |

## Mediciones con 10.000 ventas


| Función | Tiempo medido (ms) | Proyección a 1.000.000 (ms) |
|---|---:|---:|
| `valorVenta()` | 0.000078 | 0.000078 |
| `totalVendido()` | 0.100450 | 10.044969 |
| `unidadesVendidas()` | 0.010869 | 1.086872 |
| `ventaMayor()` | 0.115651 | 11.565055 |
| `ticketPromedio()` | 0.100677 | 10.067676 |
| `ventasPorCiudad()` | 0.407263 | 40.726335 |
| `totalVendidoM()` | 0.176838 | 17.683845 |
| `unidadesVendidasM()` | 0.174331 | 17.433142 |
| `ventasPorCiudadM()` | 0.457619 | 45.761864 |
| `totalPorCiudad()` | 0.872592 | 87.259180 |
| `unidadesPorProducto()` | 0.418554 | 41.855398 |
| `topProductosPorValor()` | 0.490120 | 49.012004 |
| `ventasDelDia()` | 0.148972 | 14.897198 |
| `clientesRecurrentes()` | 385.229940 | 3852299.400000 |
| `clientesRecurrentesSet()` | 0.771054 | 77.105392 |
| `comprasPorCliente()` | 0.643590 | 64.358975 |
| `clientesRecurrentesMap()` | 0.770654 | 77.065358 |
| `totalCiudadCadena()` | 0.839576 | 83.957622 |
| `totalCiudadUnaPasada()` | 0.377269 | 37.726898 |
| `primeraVenta()` | 0.000053 | 0.000053 |
| `totalVendidoInstrumentado()` | 0.096961 | 9.696149 |
| `ventaMayorInstrumentada()` | 0.064259 | 6.425858 |
| `totalPorCiudadInstrumentado()` | 0.972548 | 97.254766 |

Las tres versiones de clientes recurrentes devolvieron los mismos clientes al ordenar sus resultados. Las dos versiones de total por ciudad devolvieron el mismo valor para Medellín.

## Proyección

Pasar de 10.000 a 1.000.000 ventas multiplica la entrada por 100. Las funciones lineales se estiman multiplicando el tiempo por 100; las constantes no dependen de n. Para el ranking se supone que el catálogo conserva el mismo número de productos. Para fuerza bruta se usa una aproximación cuadrática, no una garantía, porque `includes()` puede añadir trabajo según la distribución de clientes.

- Clientes recurrentes, fuerza bruta: 3852.30 segundos (aproximadamente 1.07 horas).
- Clientes recurrentes, Set: 0.0771 segundos.
- Clientes recurrentes, Map: 0.0771 segundos.
- Total ciudad, cadena: 0.0840 segundos.
- Total ciudad, una pasada: 0.0377 segundos.

Estas cifras son estimaciones, no mediciones reales de un millón de ventas. No se considera el posible efecto de la recolección de basura, los límites de memoria o cambios de distribución.

## Riesgos

El mayor riesgo es `clientesRecurrentes()`: compara n(n−1)/2 pares y además usa `includes()`. Con un millón de ventas son 499.999.500.000 comparaciones de pares, sin contar las búsquedas adicionales. La cadena de métodos de `totalCiudadCadena()` también aumenta el consumo de memoria al crear tres arreglos intermedios. Las versiones con `map()` y `filter()` pueden incrementar el consumo de memoria y provocar recolección de basura. Map y Set requieren memoria proporcional a los clientes distintos.

## Plan de optimización

1. Priorizar `clientesRecurrentesSet()` para identificar clientes recurrentes; usar `clientesRecurrentesMap()` cuando se necesiten frecuencias. Conservar la versión original para comparación.
2. Utilizar `totalCiudadUnaPasada()` para evitar arreglos intermedios.
3. Cuando solo se necesita un acumulado, utilizar las versiones con ciclo que no materializan arreglos adicionales.
4. Comparar resultados entre versiones y repetir las mediciones con las mismas entradas antes de adoptar cambios. Evitar ejecutar la versión cuadrática con volúmenes grandes sin establecer un límite.
