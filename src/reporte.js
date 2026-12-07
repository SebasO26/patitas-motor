const RegistroClinico = require("./dominio/RegistroClinico");

const registro = new RegistroClinico();

// Datos digitalizados de Patitas
registro.registrarAtencion("Lola (gata)", {
  fecha: "02/02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});
registro.registrarAtencion("Lola (gata)", {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});
registro.registrarAtencion("Lola (gata)", {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

registro.registrarAtencion("Toby (perro)", {
  fecha: "10/01",
  motivo: "Consulta por cojera",
  veterinario: "Dr. Gómez",
  costo: 60000,
});
registro.registrarAtencion("Toby (perro)", {
  fecha: "12/01",
  motivo: "Radiografía de pata",
  veterinario: "Dr. Gómez",
  costo: 120000,
});
registro.registrarAtencion("Toby (perro)", {
  fecha: "05/04",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});

registro.registrarAtencion("Mía (gata)", {
  fecha: "18/02",
  motivo: "Esterilización",
  veterinario: "Dra. Ríos",
  costo: 280000,
});
registro.registrarAtencion("Mía (gata)", {
  fecha: "25/02",
  motivo: "Control posquirúrgico",
  veterinario: "Dra. Ríos",
  costo: 0,
});

console.log("=== Reporte de Historiales Clínicos - Patitas v0.1 ===\n");

for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  let costoTotal = 0;

  console.log(`Mascota: ${mascota}`);
  historial.recorrer((atencion) => {
    costoTotal += atencion.costo;
    console.log(
      `  - ${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | $${atencion.costo.toLocaleString("es-CO")}`
    );
  });

  // Buscamos la vacunación usando buscar() de la lista enlazada (sin índices)
  const vacunacion = historial.buscar((atencion) =>
    atencion.motivo.toLowerCase().includes("vacunación")
  );
  const textoVacunacion = vacunacion
    ? `${vacunacion.fecha} (${vacunacion.motivo} - ${vacunacion.veterinario})`
    : "sin registro";

  console.log(`  Total de atenciones: ${historial.obtenerTamanio()}`);
  console.log(`  Costo total: $${costoTotal.toLocaleString("es-CO")}`);
  console.log(`  Última vacunación: ${textoVacunacion}\n`);
}
