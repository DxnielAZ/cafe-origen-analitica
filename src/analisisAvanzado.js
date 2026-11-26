function productoEstrellaPorCiudad(ventas) {
  const conteos = new Map();

  for (const venta of ventas) {
    const ciudad = String(venta.ciudad ?? "").trim().toLowerCase();
    if (!conteos.has(ciudad)) conteos.set(ciudad, new Map());

    const productos = conteos.get(ciudad);
    productos.set(venta.producto, (productos.get(venta.producto) || 0) + 1);
  }

  const resultado = {};
  const nombres = new Map([
    ["medellín", "Medellín"], ["bogotá", "Bogotá"],
    ["cali", "Cali"], ["pereira", "Pereira"]
  ]);

  for (const [claveCiudad, productos] of conteos) {
    let estrella = null;
    let frecuenciaMaxima = -1;

    // En empate gana el producto que apareció primero en el historial.
    for (const [producto, frecuencia] of productos) {
      if (frecuencia > frecuenciaMaxima) {
        estrella = { producto, frecuencia };
        frecuenciaMaxima = frecuencia;
      }
    }
    resultado[nombres.get(claveCiudad) || claveCiudad] = estrella;
  }
  return resultado;
}

function primerClienteUnico(ventas) {
  const frecuencias = new Map();
  for (const venta of ventas) {
    frecuencias.set(venta.cliente, (frecuencias.get(venta.cliente) || 0) + 1);
  }
  for (const venta of ventas) {
    if (frecuencias.get(venta.cliente) === 1) return venta.cliente;
  }
  return null;
}

function mejorSemanaBruta(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) return null;
  let mejorTotal = -Infinity;
  let diaInicio = 0;

  for (let i = 0; i <= dias.length - k; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) suma += dias[j];
    if (suma > mejorTotal) {
      mejorTotal = suma;
      diaInicio = i + 1;
    }
  }
  return { total: mejorTotal, diaInicio };
}

function mejorSemana(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) return null;
  let suma = 0;
  for (let i = 0; i < k; i++) suma += dias[i];

  let mejorTotal = suma;
  let diaInicio = 1;

  for (let i = k; i < dias.length; i++) {
    suma += dias[i] - dias[i - k];
    if (suma > mejorTotal) {
      mejorTotal = suma;
      diaInicio = i - k + 2;
    }
  }
  return { total: mejorTotal, diaInicio };
}

function parMasCercano(catalogo, presupuesto) {
  const ordenados = [...catalogo].sort((a, b) => a.precio - b.precio);
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejorPar = null;
  let mejorSuma = -Infinity;

  while (izquierda < derecha) {
    const suma = ordenados[izquierda].precio + ordenados[derecha].precio;
    if (suma <= presupuesto) {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejorPar = [ordenados[izquierda], ordenados[derecha]];
      }
      izquierda++;
    } else {
      derecha--;
    }
  }
  return mejorPar;
}

module.exports = {
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano
};
