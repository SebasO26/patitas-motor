const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");

function describirPila(pila) {
  const items = [];
  let actual = pila.tope;
  while (actual !== null) {
    items.push(`${actual.dato.tipo}(${actual.dato.atencion.motivo})`);
    actual = actual.siguiente;
  }
  return items.length === 0 ? "[]" : `[${items.join(", ")}] (tope a la izq)`;
}

function motivosDe(registro, mascota) {
  const h = registro.obtenerHistorial(mascota);
  if (!h) return [];
  return h.aArreglo().map((a) => a.motivo);
}

function verificar(texto, ok) {
  console.log(`${ok ? "OK" : "FALLA"} - ${texto}`);
}

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = { fecha: "01/06", motivo: "A", veterinario: "Dra. Ríos", costo: 50000 };
const B = { fecha: "02/06", motivo: "B", veterinario: "Dr. Gómez", costo: 60000 };
const C = { fecha: "03/06", motivo: "C", veterinario: "Dra. Ríos", costo: 70000 };

console.log("=== Secuencia de 8 pasos del Editor (Deshacer y Rehacer) ===\n");

// Probar deshacer y rehacer cuando esta vacio
verificar(
  "0. Deshacer y rehacer en pilas vacías devuelven null sin error",
  editor.deshacer() === null && editor.rehacer() === null
);

// Paso 1: agregar A
editor.agregar("Lola", A);
verificar("1. agregar A -> [A]", JSON.stringify(motivosDe(registro, "Lola")) === '["A"]');
console.log("   Deshacer:", describirPila(editor.pilaDeshacer), "| Rehacer:", describirPila(editor.pilaRehacer));

// Paso 2: agregar B
editor.agregar("Lola", B);
verificar("2. agregar B -> [A, B]", JSON.stringify(motivosDe(registro, "Lola")) === '["A","B"]');
console.log("   Deshacer:", describirPila(editor.pilaDeshacer), "| Rehacer:", describirPila(editor.pilaRehacer));

// Paso 3: eliminar A
editor.eliminar("Lola", (x) => x.motivo === "A");
verificar("3. eliminar A -> [B]", JSON.stringify(motivosDe(registro, "Lola")) === '["B"]');
console.log("   Deshacer:", describirPila(editor.pilaDeshacer), "| Rehacer:", describirPila(editor.pilaRehacer));

// Paso 4: deshacer (revierte eliminar A)
editor.deshacer();
verificar("4. deshacer -> [A, B]", JSON.stringify(motivosDe(registro, "Lola")) === '["A","B"]');
console.log("   Deshacer:", describirPila(editor.pilaDeshacer), "| Rehacer:", describirPila(editor.pilaRehacer));

// Paso 5: deshacer (revierte agregar B)
editor.deshacer();
verificar("5. deshacer -> [A]", JSON.stringify(motivosDe(registro, "Lola")) === '["A"]');
console.log("   Deshacer:", describirPila(editor.pilaDeshacer), "| Rehacer:", describirPila(editor.pilaRehacer));

// Paso 6: rehacer (vuelve a aplicar agregar B)
editor.rehacer();
verificar("6. rehacer -> [A, B]", JSON.stringify(motivosDe(registro, "Lola")) === '["A","B"]');
console.log("   Deshacer:", describirPila(editor.pilaDeshacer), "| Rehacer:", describirPila(editor.pilaRehacer));

// Paso 7: agregar C (vacía la pila de rehacer)
editor.agregar("Lola", C);
verificar(
  "7. agregar C -> [A, B, C] y pila rehacer vacía",
  JSON.stringify(motivosDe(registro, "Lola")) === '["A","B","C"]' &&
    editor.pilaRehacer.estaVacia()
);
console.log("   Deshacer:", describirPila(editor.pilaDeshacer), "| Rehacer:", describirPila(editor.pilaRehacer));

// Paso 8: rehacer (no debe hacer nada)
const resUltimoRehacer = editor.rehacer();
verificar(
  "8. rehacer después de acción nueva no hace nada -> [A, B, C]",
  resUltimoRehacer === null &&
    JSON.stringify(motivosDe(registro, "Lola")) === '["A","B","C"]'
);
console.log("   Deshacer:", describirPila(editor.pilaDeshacer), "| Rehacer:", describirPila(editor.pilaRehacer));
