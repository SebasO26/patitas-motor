const Nodo = require("../src/estructuras/Nodo");

// Atenciones clínicas de Lola (gata de 4 años)
const atencion1 = {
  fecha: "02/02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
};

const atencion2 = {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
};

const atencion3 = {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
};

// Creamos los tres nodos
const n1 = new Nodo(atencion1);
const n2 = new Nodo(atencion2);
const n3 = new Nodo(atencion3);

// Enlazamos los nodos a mano en orden cronológico
n1.siguiente = n2;
n2.siguiente = n3;

// Guardamos la referencia al primer nodo
const cabeza = n1;

// Primer recorrido: mostrar cada atención de Lola
console.log("=== Historial clínico de Lola ===");
let actual = cabeza;
while (actual !== null) {
  const a = actual.dato;
  console.log(
    `${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString("es-CO")}`
  );
  actual = actual.siguiente;
}

// Segundo recorrido: sumar el costo total sin usar arreglos ni índices
let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}

console.log(`Costo total del historial: $${total.toLocaleString("es-CO")}`);

// Prueba del enlace perdido a propósito
console.log("\n=== Prueba rompiendo el primer enlace ===");
n1.siguiente = null;

actual = cabeza;
while (actual !== null) {
  console.log(`${actual.dato.fecha} | ${actual.dato.motivo}`);
  actual = actual.siguiente;
}
console.log("El recorrido se detuvo porque se perdió la referencia hacia el segundo nodo.");
