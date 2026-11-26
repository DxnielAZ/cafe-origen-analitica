const { ventas: ventasBase } = require("./datos");
const { generarVentas } = require("./generador");
const {
  totalVendido, unidadesVendidas, ventaMayor, ticketPromedio,
  totalPorCiudad, unidadesPorProducto, topProductosPorValor,
  ventasDelDia, clientesRecurrentesSet, primeraVenta
} = require("./analitica");
const { catalogo, comboRegalo } = require("./catalogo");
const {
  productoEstrellaPorCiudad, primerClienteUnico, mejorSemana, parMasCercano
} = require("./analisisAvanzado");
const { ventasDiarias } = require("./temporada");

const argumento = Number(process.argv[2]);
const ventas = Number.isInteger(argumento) && argumento >= 0
  ? generarVentas(argumento)
  : ventasBase;

const moneda = (valor) => `$${Number(valor || 0).toLocaleString("es-CO", { maximumFractionDigits: 0 })}`;
const linea = (titulo) => {
  console.log("\n" + "=".repeat(58));
  console.log(titulo.toUpperCase());
  console.log("=".repeat(58));
};

linea("CAFÉ ORIGEN | REPORTE DE ANALÍTICA");
console.log(`Origen de datos: ${ventas === ventasBase ? "muestra original" : "generados"}`);
console.log(`Registros analizados: ${ventas.length}`);

linea("1. RESUMEN GENERAL");
const mayor = ventaMayor(ventas);
console.log("Total vendido:", moneda(totalVendido(ventas)));
console.log("Unidades vendidas:", unidadesVendidas(ventas));
console.log("Ticket promedio:", moneda(ticketPromedio(ventas)));
console.log("Venta individual más grande:", mayor ? moneda(mayor.cantidad * mayor.precio) : "Sin ventas");

linea("2. VENTAS POR CIUDAD");
console.table(Object.entries(totalPorCiudad(ventas)).map(([ciudad, total]) => ({
  ciudad, total: moneda(total)
})));

linea("3. UNIDADES POR PRODUCTO");
console.table(Object.entries(unidadesPorProducto(ventas)).map(([producto, unidades]) => ({
  producto, unidades
})));

linea("4. TOP 3 PRODUCTOS POR VALOR");
console.table(topProductosPorValor(ventas, 3).map((item) => ({
  producto: item.producto, valorGenerado: moneda(item.total)
})));

linea("5. CLIENTES RECURRENTES");
console.log(clientesRecurrentesSet(ventas));

linea("6. PRODUCTO ESTRELLA POR CIUDAD");
console.table(Object.entries(productoEstrellaPorCiudad(ventas)).map(([ciudad, dato]) => ({
  ciudad, producto: dato.producto, apariciones: dato.frecuencia
})));

linea("7. COMBO DE REGALO ($87.000)");
const combo = comboRegalo(catalogo, 87000);
console.log(combo ? combo.map((p) => p.producto).join(" + ") : "No existe combinación");

linea("8. CLIENTE PARA CUPÓN");
console.log("Primer cliente con una sola compra:", primerClienteUnico(ventas) ?? "No encontrado");

linea("9. MEJOR SEMANA DE SEPTIEMBRE");
const semana = mejorSemana(ventasDiarias, 7);
console.log(semana
  ? `Día de inicio: ${semana.diaInicio} | Total: ${moneda(semana.total * 1000)}`
  : "No hay suficientes días");

linea("10. RESUMEN DE DÍAS");
const fechasPrueba = ventas === ventasBase
  ? ["2026-09-01", "2026-09-30"]
  : [ventas[0]?.fecha || "2026-09-01", "1900-01-01"];
for (const fecha of fechasPrueba) {
  const dia = ventasDelDia(ventas, fecha);
  console.log(`${fecha}: ${dia.cantidadVentas} registros | ${dia.unidades} unidades | ${moneda(dia.total)} | ticket ${moneda(dia.ticketPromedio)}`);
}

linea("11. OTRAS CONSULTAS DE CATÁLOGO");
console.log("Par más cercano a $100.000:",
  parMasCercano(catalogo, 100000)?.map((p) => p.producto).join(" + ") ?? "Sin solución");
console.log("Primera venta:", primeraVenta(ventas) ? `ID ${primeraVenta(ventas).id}` : "Sin ventas");

console.log("\nReporte finalizado.");
