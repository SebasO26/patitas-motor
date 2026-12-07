const Cola = require("../src/estructuras/Cola");

console.log("=== Pruebas de Cola (Sala de espera) ===");

const salaEspera = new Cola();

const turnos = [
  { mascota: "Lola", tutor: "Camila", horaLlegada: "08:00", motivo: "Vacunación" },
  { mascota: "Toby", tutor: "Andrés", horaLlegada: "08:10", motivo: "Control de peso" },
  { mascota: "Mía", tutor: "Sofía", horaLlegada: "08:15", motivo: "Revisión general" },
  { mascota: "Max", tutor: "Carlos", horaLlegada: "08:25", motivo: "Revisión de piel" },
  { mascota: "Luna", tutor: "Laura", horaLlegada: "08:30", motivo: "Desparasitación" },
];

for (const turno of turnos) {
  salaEspera.encolar(turno);
}

console.log("Turnos esperando:", salaEspera.tamanio());
console.log("Siguiente en pasar (verFrente):", salaEspera.verFrente().mascota);

console.log("\nAtendiendo en orden de llegada (FIFO):");
const ordenSalida = [];
while (!salaEspera.estaVacia()) {
  const atendido = salaEspera.desencolar();
  ordenSalida.push(atendido.mascota);
  console.log(` - ${atendido.horaLlegada} | ${atendido.mascota} (Tutor: ${atendido.tutor}) - ${atendido.motivo}`);
}

const ordenEsperado = ["Lola", "Toby", "Mía", "Max", "Luna"];
console.log(
  "Orden FIFO correcto:",
  JSON.stringify(ordenSalida) === JSON.stringify(ordenEsperado) ? "OK" : "FALLA"
);

// Probar desencolar en cola vacía
const vacio = salaEspera.desencolar();
console.log(
  "Desencolar cola vacía devuelve null y deja frente/final en null:",
  vacio === null && salaEspera.frente === null && salaEspera.final === null
    ? "OK"
    : "FALLA"
);

// Comparación de rendimiento con 100.000 turnos
const CANTIDAD = 100000;
console.log(`\n=== Comparación con ${CANTIDAD.toLocaleString("es-CO")} turnos ===`);

const colaPrueba = new Cola();
console.time("Cola con nodos (encolar + desencolar)");
for (let i = 0; i < CANTIDAD; i++) {
  colaPrueba.encolar(i);
}
for (let i = 0; i < CANTIDAD; i++) {
  colaPrueba.desencolar();
}
console.timeEnd("Cola con nodos (encolar + desencolar)");

const arregloPrueba = [];
console.time("Arreglo con push + shift");
for (let i = 0; i < CANTIDAD; i++) {
  arregloPrueba.push(i);
}
for (let i = 0; i < CANTIDAD; i++) {
  arregloPrueba.shift();
}
console.timeEnd("Arreglo con push + shift");
