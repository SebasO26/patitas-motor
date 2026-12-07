const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
} = require("../src/catalogo");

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
