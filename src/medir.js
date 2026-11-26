const { generarVentas } = require("./generador");
const {
  totalVendidoInstrumentado,
  ventaMayorInstrumentada,
  totalPorCiudadInstrumentado,
  primeraVenta,
  clientesRecurrentes,
  clientesRecurrentesSet,
  clientesRecurrentesMap,
  totalCiudadCadena,
  totalCiudadUnaPasada
} = require("./analitica");

console.log("=== CONTEO DE OPERACIONES ===");
const filas = [];
for (const n of [100, 1000, 10000, 100000]) {
  const ventas = generarVentas(n);
  const a = { operaciones: 0 };
  const b = { operaciones: 0 };
  const c = { operaciones: 0 };

  totalVendidoInstrumentado(ventas, a);
  ventaMayorInstrumentada(ventas, b);
  totalPorCiudadInstrumentado(ventas, c);

  filas.push({
    n,
    totalVendido: a.operaciones,
    ventaMayor: b.operaciones,
    totalPorCiudad: c.operaciones,
    primeraVenta: ventas.length > 0 ? 1 : 0
  });
}
console.table(filas);

console.log("\n=== CLIENTES RECURRENTES: TIEMPOS ===");
for (const n of [1000, 10000, 100000]) {
  const ventas = generarVentas(n);
  console.time(`Set ${n}`);
  clientesRecurrentesSet(ventas);
  console.timeEnd(`Set ${n}`);

  console.time(`Map ${n}`);
  clientesRecurrentesMap(ventas);
  console.timeEnd(`Map ${n}`);

  if (n <= 10000) {
    console.time(`Original ${n}`);
    clientesRecurrentes(ventas);
    console.timeEnd(`Original ${n}`);
  } else {
    console.log(`Original ${n}: omitida para evitar una ejecución excesivamente lenta.`);
  }
}

console.log("\n=== CADENA VS UNA PASADA (10.000) ===");
const muestra = generarVentas(10000);
const ciudad = "Medellín";
console.log("Mismo resultado:",
  totalCiudadCadena(muestra, ciudad) === totalCiudadUnaPasada(muestra, ciudad));
