const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const RegistroClinico = require("../src/dominio/RegistroClinico");

const registro = new RegistroClinico();

// Historiales de Lola, Toby y Mía
registro.registrarAtencion("Lola", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
registro.registrarAtencion("Lola", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
registro.registrarAtencion("Lola", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

registro.registrarAtencion("Toby", { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 });
registro.registrarAtencion("Toby", { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 });
registro.registrarAtencion("Toby", { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });

registro.registrarAtencion("Mía", { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 });
registro.registrarAtencion("Mía", { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 });

console.log("=== Comparación iterativa vs recursiva (MiniReto 11) ===\n");

for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota);

  let costoIterativo = 0;
  historial.recorrer((a) => {
    costoIterativo += a.costo;
  });

  const tamIter = historial.obtenerTamanio();
  const tamRec = historial.tamanioRecursivo();
  const costoRec = historial.costoTotalRecursivo();
  const vacIter = historial.buscar((a) => a.motivo.toLowerCase().includes("vacunación"));
  const vacRec = historial.buscarRecursivo((a) => a.motivo.toLowerCase().includes("vacunación"));

  console.log(`Mascota: ${mascota}`);
  console.log(`  Tamaño (iter=${tamIter}, rec=${tamRec}): ${tamIter === tamRec ? "OK" : "FALLA"}`);
  console.log(`  Costo  (iter=${costoIterativo}, rec=${costoRec}): ${costoIterativo === costoRec ? "OK" : "FALLA"}`);
  console.log(`  Buscar vacunación coincide: ${vacIter === vacRec ? "OK" : "FALLA"}`);
}

console.log("\n=== Historial de Lola al revés (más reciente primero) ===");
registro.obtenerHistorial("Lola").imprimirAlReves((a) => {
  console.log(`  - ${a.fecha} | ${a.motivo} | $${a.costo.toLocaleString("es-CO")}`);
});

console.log("\n=== Prueba de desbordamiento con 100.000 atenciones ===");
const listaGigante = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  listaGigante.agregarAlFinal({ fecha: "01/01", motivo: `Atención ${i}`, costo: 1000 });
}

try {
  listaGigante.tamanioRecursivo();
} catch (error) {
  console.log(`Error capturado correctamente: ${error.name}: ${error.message}`);
}
