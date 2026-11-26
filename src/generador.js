const PRODUCTOS = [
  { producto: "Origen Huila 500 g", precio: 42000 },
  { producto: "Origen Nariño 250 g", precio: 26000 },
  { producto: "Origen Sierra 500 g", precio: 45000 },
  { producto: "Prensa francesa", precio: 95000 },
  { producto: "Molino manual", precio: 120000 }
];
const CIUDADES = ["Medellín", "Bogotá", "Cali", "Pereira"];

function enteroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generarVentas(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("La cantidad de ventas debe ser un entero mayor o igual a cero.");
  }

  const ventas = [];
  const cantidadClientes = Math.max(1, Math.floor(n / 3));

  for (let i = 0; i < n; i++) {
    const producto = PRODUCTOS[enteroAleatorio(0, PRODUCTOS.length - 1)];
    const dia = String(enteroAleatorio(1, 30)).padStart(2, "0");

    ventas.push({
      id: i + 1,
      fecha: `2026-09-${dia}`,
      cliente: `C${String(enteroAleatorio(1, cantidadClientes)).padStart(4, "0")}`,
      producto: producto.producto,
      ciudad: CIUDADES[enteroAleatorio(0, CIUDADES.length - 1)],
      cantidad: enteroAleatorio(1, 5),
      precio: producto.precio
    });
  }
  return ventas;
}

module.exports = { generarVentas };
