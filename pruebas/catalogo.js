const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
} = require("../src/dominio/catalogo");

console.log("=== Catálogo original de Patitas ===\n");
listarCatalogo(catalogo);

const totalOriginal = contarServicios(catalogo);
const profOriginal = profundidad(catalogo);

console.log("\nTotal de servicios (esperado 9):", totalOriginal, totalOriginal === 9 ? "OK" : "FALLA");
console.log("Profundidad (esperado 3):", profOriginal, profOriginal === 3 ? "OK" : "FALLA");

// Agregamos una subcategoria nueva dentro de "Especializada" en una copia
const catalogoAmpliado = JSON.parse(JSON.stringify(catalogo));
catalogoAmpliado.subcategorias[0].subcategorias[0].subcategorias.push({
  nombre: "Oftalmología",
  servicios: [{ nombre: "Revisión ocular", precio: 95000 }],
  subcategorias: [],
});

console.log("\n=== Catálogo ampliado (con Oftalmología dentro de Especializada) ===\n");
listarCatalogo(catalogoAmpliado);

const totalAmpliado = contarServicios(catalogoAmpliado);
const profAmpliada = profundidad(catalogoAmpliado);

console.log("\nTotal de servicios ampliado (esperado 10):", totalAmpliado, totalAmpliado === 10 ? "OK" : "FALLA");
console.log("Profundidad ampliada (esperado 4):", profAmpliada, profAmpliada === 4 ? "OK" : "FALLA");

const {
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/dominio/catalogo");

console.log("\n=== Pruebas de búsqueda, rutas y paquetes (MiniReto 10) ===");

// 1. buscarServicio: primer nivel, nivel profundo y no existente
const servNivel1 = buscarServicio(catalogo, "Rabia");
const servProfundo = buscarServicio(catalogo, "Gata");
const servNoExiste = buscarServicio(catalogo, "Peluquería");

console.log(
  "buscarServicio('Rabia'):",
  servNivel1 && servNivel1.precio === 45000 ? "OK" : "FALLA"
);
console.log(
  "buscarServicio('Gata'):",
  servProfundo && servProfundo.precio === 280000 ? "OK" : "FALLA"
);
console.log(
  "buscarServicio('Peluquería') === null:",
  servNoExiste === null ? "OK" : "FALLA"
);

// 2. rutaDeServicio: primer nivel, nivel profundo y no existente
const rutaNivel1 = rutaDeServicio(catalogo, "Rabia");
const rutaGata = rutaDeServicio(catalogo, "Gata");
const rutaNoExiste = rutaDeServicio(catalogo, "Peluquería");

console.log(
  "rutaDeServicio('Rabia'):",
  JSON.stringify(rutaNivel1) === JSON.stringify(["Patitas", "Vacunas", "Rabia"])
    ? "OK"
    : "FALLA"
);
console.log(
  "rutaDeServicio('Gata'):",
  JSON.stringify(rutaGata) === JSON.stringify(["Patitas", "Cirugías", "Esterilización", "Gata"])
    ? "OK"
    : "FALLA",
  "->",
  rutaGata.join(" > ")
);
console.log(
  "rutaDeServicio('Peluquería') === null:",
  rutaNoExiste === null ? "OK" : "FALLA"
);

// 3. precioPaquete de Cirugías (780.000 - 10% = 702.000)
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
const paqueteCirugias = precioPaquete(cirugias);
console.log(
  "precioPaquete(Cirugías) === 702000:",
  paqueteCirugias === 702000 ? "OK" : "FALLA",
  `($${paqueteCirugias.toLocaleString("es-CO")})`
);

// 4. serviciosEnRango(catalogo, 80000, 150000) -> 5 servicios
const enRango = serviciosEnRango(catalogo, 80000, 150000);
console.log(
  "serviciosEnRango(80000, 150000) devuelve 5 servicios:",
  enRango.length === 5 ? "OK" : "FALLA",
  "->",
  enRango.map((s) => `${s.nombre} ($${s.precio.toLocaleString("es-CO")})`).join(", ")
);
