// Funciones principales del motor de analítica de Café Origen.

const normalizar = (texto) => String(texto ?? "").trim().toLowerCase();

function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) total += valorVenta(venta);
  return total;
}

function unidadesVendidas(ventas) {
  let unidades = 0;
  for (const venta of ventas) unidades += venta.cantidad;
  return unidades;
}

function ventaMayor(ventas) {
  if (ventas.length === 0) return null;
  let mayor = ventas[0];
  for (const venta of ventas) {
    if (valorVenta(venta) > valorVenta(mayor)) mayor = venta;
  }
  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let cantidadVentasValidas = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      cantidadVentasValidas++;
    }
  }
  return cantidadVentasValidas === 0 ? 0 : total / cantidadVentasValidas;
}

function ventasPorCiudad(ventas, ciudad) {
  const ciudadBuscada = normalizar(ciudad);
  let total = 0;
  for (const venta of ventas) {
    if (normalizar(venta.ciudad) === ciudadBuscada) total += valorVenta(venta);
  }
  return total;
}

// Versiones con métodos de arreglo para comparar con las versiones de ciclos.
function totalVendidoM(ventas) {
  return ventas.map(valorVenta).reduce((total, valor) => total + valor, 0);
}

function unidadesVendidasM(ventas) {
  return ventas.map((venta) => venta.cantidad).reduce((total, cantidad) => total + cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const buscada = normalizar(ciudad);
  return ventas
    .filter((venta) => normalizar(venta.ciudad) === buscada)
    .map(valorVenta)
    .reduce((total, valor) => total + valor, 0);
}

function totalPorCiudad(ventas) {
  const totales = {};
  const nombres = new Map([
    ["medellín", "Medellín"], ["bogotá", "Bogotá"],
    ["cali", "Cali"], ["pereira", "Pereira"]
  ]);

  for (const venta of ventas) {
    const clave = normalizar(venta.ciudad);
    const ciudad = nombres.get(clave) || venta.ciudad.trim();
    totales[ciudad] = (totales[ciudad] || 0) + valorVenta(venta);
  }
  return totales;
}

function unidadesPorProducto(ventas) {
  const unidades = {};
  for (const venta of ventas) {
    unidades[venta.producto] = (unidades[venta.producto] || 0) + venta.cantidad;
  }
  return unidades;
}

function topProductosPorValor(ventas, k) {
  const totales = {};
  for (const venta of ventas) {
    totales[venta.producto] = (totales[venta.producto] || 0) + valorVenta(venta);
  }
  return Object.entries(totales)
    .map(([producto, total]) => ({ producto, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, Math.max(0, k));
}

function ventasDelDia(ventas, fecha) {
  const delDia = ventas.filter((venta) => venta.fecha === fecha);
  const total = totalVendido(delDia);
  const unidades = unidadesVendidas(delDia);
  const validas = delDia.filter((venta) => venta.cantidad > 0).length;
  return {
    fecha,
    cantidadVentas: delDia.length,
    ventasValidas: validas,
    unidades,
    total,
    ticketPromedio: validas === 0 ? 0 : total / validas
  };
}

// Implementación original de fuerza bruta. Se conserva para estudiar su costo.
function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (
        ventas[i].cliente === ventas[j].cliente &&
        !recurrentes.includes(ventas[i].cliente)
      ) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

// Optimización con Set: búsqueda promedio O(1).
function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();

  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) recurrentes.add(venta.cliente);
    else vistos.add(venta.cliente);
  }
  return [...recurrentes];
}

// Conteo de compras por cliente con Map.
function comprasPorCliente(ventas) {
  const compras = new Map();
  for (const venta of ventas) {
    compras.set(venta.cliente, (compras.get(venta.cliente) || 0) + 1);
  }
  return compras;
}

function clientesRecurrentesMap(ventas) {
  return [...comprasPorCliente(ventas)]
    .filter(([, cantidad]) => cantidad > 1)
    .map(([cliente]) => cliente);
}

// Versiones instrumentadas. contador.operaciones se incrementa explícitamente.
function totalVendidoInstrumentado(ventas, contador = { operaciones: 0 }) {
  let total = 0;
  for (const venta of ventas) {
    contador.operaciones++;
    total += valorVenta(venta);
  }
  return total;
}

function ventaMayorInstrumentada(ventas, contador = { operaciones: 0 }) {
  if (ventas.length === 0) return null;
  let mayor = ventas[0];
  for (let i = 1; i < ventas.length; i++) {
    contador.operaciones++; // comparación de máximos
    if (valorVenta(ventas[i]) > valorVenta(mayor)) mayor = ventas[i];
  }
  return mayor;
}

function totalPorCiudadInstrumentado(ventas, contador = { operaciones: 0 }) {
  const totales = {};
  for (const venta of ventas) {
    contador.operaciones++; // visita del registro
    const ciudad = normalizar(venta.ciudad);
    contador.operaciones++; // consulta/actualización del grupo
    totales[ciudad] = (totales[ciudad] || 0) + valorVenta(venta);
  }
  return totales;
}

// Comparación de memoria/recorridos: tres arreglos intermedios en la cadena.
function totalCiudadCadena(ventas, ciudad) {
  const buscada = normalizar(ciudad);
  return ventas
    .map((venta) => ({ ...venta, ciudadNormalizada: normalizar(venta.ciudad) }))
    .filter((venta) => venta.ciudadNormalizada === buscada)
    .map(valorVenta)
    .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
  const buscada = normalizar(ciudad);
  let total = 0;
  for (const venta of ventas) {
    if (normalizar(venta.ciudad) === buscada) total += valorVenta(venta);
  }
  return total;
}

// Complejidad constante.
function primeraVenta(ventas) {
  return ventas.length > 0 ? ventas[0] : null;
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  clientesRecurrentes,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap,
  totalVendidoInstrumentado,
  ventaMayorInstrumentada,
  totalPorCiudadInstrumentado,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  primeraVenta
};
