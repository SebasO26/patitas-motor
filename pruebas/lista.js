const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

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

console.log("\n=== Pruebas de casos borde (MiniReto 3) ===");

// Caso borde 1: eliminar en una lista vacía
const vacia = new ListaEnlazada();
const resVacia = vacia.eliminar((x) => x === "A");
verificar(
  "1. Eliminar en lista vacía devuelve null y mantiene estado",
  resVacia === null &&
    vacia.cabeza === null &&
    vacia.cola === null &&
    vacia.obtenerTamanio() === 0
);

// Caso borde 2: eliminar el único nodo
const unNodo = new ListaEnlazada();
unNodo.agregarAlFinal("A");
const resUnico = unNodo.eliminar((x) => x === "A");
verificar(
  "2. Eliminar el único nodo deja cabeza y cola en null",
  resUnico === "A" &&
    unNodo.cabeza === null &&
    unNodo.cola === null &&
    unNodo.obtenerTamanio() === 0
);

// Caso borde 3: eliminar la cabeza
const listaCabeza = new ListaEnlazada();
listaCabeza.agregarAlFinal("A");
listaCabeza.agregarAlFinal("B");
listaCabeza.agregarAlFinal("C");
const resCabeza = listaCabeza.eliminar((x) => x === "A");
verificar(
  "3. Eliminar la cabeza actualiza cabeza a B y mantiene cola en C",
  resCabeza === "A" &&
    listaCabeza.cabeza.dato === "B" &&
    listaCabeza.cola.dato === "C" &&
    listaCabeza.obtenerTamanio() === 2 &&
    JSON.stringify(listaCabeza.aArreglo()) === JSON.stringify(["B", "C"])
);

// Caso borde 4: eliminar la cola
const listaCola = new ListaEnlazada();
listaCola.agregarAlFinal("A");
listaCola.agregarAlFinal("B");
listaCola.agregarAlFinal("C");
const resCola = listaCola.eliminar((x) => x === "C");
verificar(
  "4. Eliminar la cola actualiza cola a B con siguiente en null",
  resCola === "C" &&
    listaCola.cabeza.dato === "A" &&
    listaCola.cola.dato === "B" &&
    listaCola.cola.siguiente === null &&
    listaCola.obtenerTamanio() === 2 &&
    JSON.stringify(listaCola.aArreglo()) === JSON.stringify(["A", "B"])
);

// Caso borde 5: eliminar algo que no existe
const resInexistente = listaCola.eliminar((x) => x === "Z");
verificar(
  "5. Eliminar un dato inexistente devuelve null y no altera la lista",
  resInexistente === null &&
    listaCola.cabeza.dato === "A" &&
    listaCola.cola.dato === "B" &&
    listaCola.obtenerTamanio() === 2
);

// Caso borde 6: insertar después de la cola
const insertado = listaCola.insertarDespuesDe((x) => x === "B", "D");
verificar(
  "6. Insertar después de la cola actualiza la cola al nuevo nodo",
  insertado === true &&
    listaCola.cabeza.dato === "A" &&
    listaCola.cola.dato === "D" &&
    listaCola.cola.siguiente === null &&
    listaCola.obtenerTamanio() === 3 &&
    JSON.stringify(listaCola.aArreglo()) === JSON.stringify(["A", "B", "D"])
);

// Pruebas adicionales: buscar e insertar en medio
const encontrado = listaCola.buscar((x) => x === "B");
const noEncontrado = listaCola.buscar((x) => x === "X");
listaCola.insertarDespuesDe((x) => x === "A", "A2");
verificar(
  "Extra: buscar e insertar en medio funcionan correctamente",
  encontrado === "B" &&
    noEncontrado === null &&
    JSON.stringify(listaCola.aArreglo()) === JSON.stringify(["A", "A2", "B", "D"]) &&
    listaCola.obtenerTamanio() === 4
);
