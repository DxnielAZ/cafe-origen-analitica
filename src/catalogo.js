const catalogo = [
  { producto: "Origen Nariño 250 g", precio: 26000 },
  { producto: "Origen Huila 500 g", precio: 42000 },
  { producto: "Origen Sierra 500 g", precio: 45000 },
  { producto: "Filtros de papel x100", precio: 18000 },
  { producto: "Taza de cerámica", precio: 35000 },
  { producto: "Origen Huila 1 kg", precio: 79000 },
  { producto: "Prensa francesa", precio: 95000 },
  { producto: "Molino manual", precio: 120000 }
];

// Fuerza bruta: prueba todos los pares distintos.
function comboRegaloBruta(productos, valor) {
  for (let i = 0; i < productos.length; i++) {
    for (let j = i + 1; j < productos.length; j++) {
      if (productos[i].precio + productos[j].precio === valor) {
        return [productos[i], productos[j]];
      }
    }
  }
  return null;
}

// Una pasada con Map: busca el complemento del precio actual.
function comboRegalo(productos, valor) {
  const vistos = new Map();
  for (const producto of productos) {
    const complemento = valor - producto.precio;
    if (vistos.has(complemento)) {
      return [vistos.get(complemento), producto];
    }
    if (!vistos.has(producto.precio)) vistos.set(producto.precio, producto);
  }
  return null;
}

module.exports = { catalogo, comboRegaloBruta, comboRegalo };
