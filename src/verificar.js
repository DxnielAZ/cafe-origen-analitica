const { ventas } = require("./datos");
const {
  totalVendido, totalVendidoM,
  unidadesVendidas, unidadesVendidasM,
  ventasPorCiudad, ventasPorCiudadM
} = require("./analitica");

const pruebas = [
  ["totalVendido", () => totalVendido(ventas), () => totalVendidoM(ventas)],
  ["unidadesVendidas", () => unidadesVendidas(ventas), () => unidadesVendidasM(ventas)],
  ["ventasPorCiudad Medellín", () => ventasPorCiudad(ventas, " Medellín "), () => ventasPorCiudadM(ventas, " Medellín ")]
];

for (const [nombre, ciclo, metodos] of pruebas) {
  const a = ciclo();
  const b = metodos();
  console.log(`${nombre}: ${Object.is(a, b) ? "OK" : "DIFERENTE"} | ciclo=${a} | métodos=${b}`);
}

console.log("\nCasos borde:");
for (const [nombre, fn] of [
  ["totalVendido", totalVendido],
  ["unidadesVendidas", unidadesVendidas],
  ["ventaMayor", ventaMayorSeguro],
  ["ticketPromedio", ticketPromedioSeguro]
]) {
  try {
    console.log(`${nombre}([]):`, fn([]));
  } catch (error) {
    console.log(`${nombre}: ERROR - ${error.message}`);
  }
}

function ventaMayorSeguro(arr) {
  return require("./analitica").ventaMayor(arr);
}
function ticketPromedioSeguro(arr) {
  return require("./analitica").ticketPromedio(arr);
}



