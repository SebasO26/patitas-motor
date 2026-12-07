const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const {
  catalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/dominio/catalogo");

let aprobadas = 0;
let falladas = 0;

function probar(nombre, condicion) {
  if (condicion) {
    console.log(`OK    - ${nombre}`);
    aprobadas++;
  } else {
    console.log(`FALLA - ${nombre}`);
    falladas++;
  }
}

console.log("=== Pruebas finales del Motor Patitas v1.0 ===\n");

// 1. Nodo
const n1 = new Nodo("A");
const n2 = new Nodo("B");
n1.siguiente = n2;
probar("Nodo (normal): enlaza dato y siguiente", n1.dato === "A" && n1.siguiente.dato === "B");
probar("Nodo (borde): siguiente inicia en null", n2.siguiente === null);

// 2. ListaEnlazada
const lista = new ListaEnlazada();
lista.agregarAlFinal(10);
lista.agregarAlInicio(5);
lista.insertarDespuesDe((x) => x === 10, 15);
probar(
  "ListaEnlazada (normal): inserciones, búsqueda y orden",
  JSON.stringify(lista.aArreglo()) === "[5,10,15]" &&
    lista.buscar((x) => x === 10) === 10 &&
    lista.obtenerTamanio() === 3 &&
    lista.tamanioRecursivo() === 3
);
const elimCola = lista.eliminar((x) => x === 15);
const listaVacia = new ListaEnlazada();
probar(
  "ListaEnlazada (borde): eliminar cola y eliminar en lista vacía",
  elimCola === 15 &&
    lista.cola.dato === 10 &&
    lista.cola.siguiente === null &&
    listaVacia.eliminar((x) => x === 1) === null
);

// 3. Cola
const cola = new Cola();
cola.encolar("Lola");
cola.encolar("Toby");
probar(
  "Cola (normal): respeta principio FIFO y verFrente",
  cola.verFrente() === "Lola" &&
    cola.desencolar() === "Lola" &&
    cola.desencolar() === "Toby" &&
    cola.tamanio() === 0
);
probar(
  "Cola (borde): desencolar vacía devuelve null y limpia frente/final",
  cola.desencolar() === null && cola.frente === null && cola.final === null
);

// 4. Pila
const pila = new Pila();
pila.apilar("primero");
pila.apilar("segundo");
probar(
  "Pila (normal): respeta principio LIFO y verTope",
  pila.verTope() === "segundo" &&
    pila.desapilar() === "segundo" &&
    pila.desapilar() === "primero" &&
    pila.tamanio() === 0
);
probar(
  "Pila (borde): desapilar y verTope en pila vacía devuelven null",
  pila.desapilar() === null && pila.verTope() === null
);

// 5. RegistroClinico
const registro = new RegistroClinico();
registro.registrarAtencion("Lola", { motivo: "Vacuna", costo: 85000 });
probar(
  "RegistroClinico (normal): crea historial y agrega atención",
  registro.obtenerHistorial("Lola").obtenerTamanio() === 1
);
probar(
  "RegistroClinico (borde): mascota inexistente devuelve null",
  registro.obtenerHistorial("NoExiste") === null
);

// 6. Recepcion
const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: "Max", tipo: "General" });
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
probar(
  "Recepcion (normal): atiende urgencias antes que generales",
  recepcion.llamarSiguiente().mascota === "Luna" &&
    recepcion.llamarSiguiente().mascota === "Max"
);
probar(
  "Recepcion (borde): llamarSiguiente con sala vacía devuelve null",
  recepcion.llamarSiguiente() === null
);

// 7. Editor
const regEditor = new RegistroClinico();
const editor = new Editor(regEditor);
editor.agregar("Toby", { motivo: "A", costo: 10000 });
editor.agregar("Toby", { motivo: "B", costo: 20000 });
editor.deshacer();
editor.rehacer();
probar(
  "Editor (normal): deshacer y rehacer restauran correctamente",
  regEditor.obtenerHistorial("Toby").obtenerTamanio() === 2
);
editor.deshacer();
editor.agregar("Toby", { motivo: "C", costo: 30000 });
probar(
  "Editor (borde): acción nueva invalida rehacer",
  editor.rehacer() === null &&
    regEditor.obtenerHistorial("Toby").obtenerTamanio() === 2
);

// 8. Catálogo recursivo
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
probar(
  "Catálogo (normal): contar, profundidad, ruta, paquete y rango",
  contarServicios(catalogo) === 9 &&
    profundidad(catalogo) === 3 &&
    JSON.stringify(rutaDeServicio(catalogo, "Gata")) ===
      JSON.stringify(["Patitas", "Cirugías", "Esterilización", "Gata"]) &&
    precioPaquete(cirugias) === 702000 &&
    serviciosEnRango(catalogo, 80000, 150000).length === 5
);
probar(
  "Catálogo (borde): buscar y ruta de servicio inexistente devuelven null",
  buscarServicio(catalogo, "Peluquería") === null &&
    rutaDeServicio(catalogo, "Peluquería") === null
);

console.log(`\nResultado final: ${aprobadas} OK, ${falladas} FALLA.`);
if (falladas > 0) {
  process.exit(1);
}
