const ListaEnlazada = require("../src/ListaEnlazada");

function verificar(nombrePrueba, condicion) {
  if (condicion) {
    console.log(`OK - ${nombrePrueba}`);
  } else {
    console.log(`FALLA - ${nombrePrueba}`);
  }
}

console.log("=== Pruebas de ListaEnlazada (6 casos de inserción) ===");

// Caso 1: agregar al final en lista vacía
const lista1 = new ListaEnlazada();
lista1.agregarAlFinal("Vacunación");
verificar(
  "1. Agregar al final en lista vacía",
  lista1.cabeza.dato === "Vacunación" &&
    lista1.cola.dato === "Vacunación" &&
    lista1.cabeza === lista1.cola &&
    lista1.obtenerTamanio() === 1 &&
    JSON.stringify(lista1.aArreglo()) === JSON.stringify(["Vacunación"])
);

// Caso 2: agregar al final en lista con un nodo
lista1.agregarAlFinal("Control de peso");
verificar(
  "2. Agregar al final en lista con un nodo",
  lista1.cabeza.dato === "Vacunación" &&
    lista1.cola.dato === "Control de peso" &&
    lista1.obtenerTamanio() === 2 &&
    JSON.stringify(lista1.aArreglo()) === JSON.stringify(["Vacunación", "Control de peso"])
);

// Caso 3: agregar al final en lista con varios nodos
lista1.agregarAlFinal("Limpieza dental");
verificar(
  "3. Agregar al final en lista con varios nodos",
  lista1.cabeza.dato === "Vacunación" &&
    lista1.cola.dato === "Limpieza dental" &&
    lista1.cola.siguiente === null &&
    lista1.obtenerTamanio() === 3 &&
    JSON.stringify(lista1.aArreglo()) ===
      JSON.stringify(["Vacunación", "Control de peso", "Limpieza dental"])
);

// Caso 4: agregar al inicio en lista vacía
const lista2 = new ListaEnlazada();
lista2.agregarAlInicio("Limpieza dental");
verificar(
  "4. Agregar al inicio en lista vacía",
  lista2.cabeza.dato === "Limpieza dental" &&
    lista2.cola.dato === "Limpieza dental" &&
    lista2.cabeza === lista2.cola &&
    lista2.obtenerTamanio() === 1 &&
    JSON.stringify(lista2.aArreglo()) === JSON.stringify(["Limpieza dental"])
);

// Caso 5: agregar al inicio en lista con un nodo
lista2.agregarAlInicio("Control de peso");
verificar(
  "5. Agregar al inicio en lista con un nodo",
  lista2.cabeza.dato === "Control de peso" &&
    lista2.cola.dato === "Limpieza dental" &&
    lista2.obtenerTamanio() === 2 &&
    JSON.stringify(lista2.aArreglo()) === JSON.stringify(["Control de peso", "Limpieza dental"])
);

// Caso 6: agregar al inicio en lista con varios nodos
lista2.agregarAlInicio("Vacunación");
verificar(
  "6. Agregar al inicio en lista con varios nodos",
  lista2.cabeza.dato === "Vacunación" &&
    lista2.cola.dato === "Limpieza dental" &&
    lista2.obtenerTamanio() === 3 &&
    JSON.stringify(lista2.aArreglo()) ===
      JSON.stringify(["Vacunación", "Control de peso", "Limpieza dental"])
);

// Probar recorrer con callback
console.log("\nRecorrido de lista2:");
lista2.recorrer((dato) => console.log(" -", dato));
