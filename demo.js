const RegistroClinico = require("./src/dominio/RegistroClinico");
const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");
const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("./src/dominio/catalogo");

function aMinutos(horaTexto) {
  const [horas, minutos] = horaTexto.split(":").map(Number);
  return horas * 60 + minutos;
}

function aHora(minutosTotales) {
  const horas = Math.floor(minutosTotales / 60);
  const minutos = minutosTotales % 60;
  return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

console.log("====================================================");
console.log("        MOTOR PATITAS v1.0 - DEMOSTRACIÓN FINAL     ");
console.log("====================================================\n");

// ------------------------------------------------------------------
// SECCIÓN 1: Catálogo de servicios con su jerarquía
// ------------------------------------------------------------------
console.log("1. CATÁLOGO DE SERVICIOS CON SU JERARQUÍA");
console.log("----------------------------------------------------");
listarCatalogo(catalogo);
console.log(`\nTotal de servicios disponibles: ${contarServicios(catalogo)}`);
console.log(`Niveles de profundidad del catálogo: ${profundidad(catalogo)}\n`);

// ------------------------------------------------------------------
// SECCIÓN 2: Simulación de la mañana con urgencias
// ------------------------------------------------------------------
console.log("2. SIMULACIÓN DE LA MAÑANA CON URGENCIAS");
console.log("----------------------------------------------------");

const llegadasSabado = [
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", veterinario: "Dra. Ríos", costo: 85000 },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", veterinario: "Dr. Gómez", costo: 60000 },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", veterinario: "Dra. Ríos", costo: 150000 },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", veterinario: "Dr. Gómez", costo: 35000 },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", veterinario: "Dra. Ríos", costo: 120000 },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", veterinario: "Dr. Gómez", costo: 50000 },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", veterinario: "Dra. Ríos", costo: 180000 },
];

const DURACION = 20;
const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

const pendientes = llegadasSabado.map((item) => ({
  ...item,
  minutoLlegada: aMinutos(item.hora),
}));

let idx = 0;
let minuto = pendientes[0].minutoLlegada;
let consultorioLibre = minuto;

let sumaUrg = 0;
let contUrg = 0;
let sumaGen = 0;
let contGen = 0;

while (idx < pendientes.length || recepcion.hayEsperando()) {
  while (idx < pendientes.length && pendientes[idx].minutoLlegada <= minuto) {
    recepcion.registrarLlegada(pendientes[idx]);
    idx++;
  }

  if (minuto >= consultorioLibre && recepcion.hayEsperando()) {
    const turno = recepcion.llamarSiguiente();
    const espera = minuto - turno.minutoLlegada;

    if (turno.tipo === "Urgencia") {
      sumaUrg += espera;
      contUrg++;
    } else {
      sumaGen += espera;
      contGen++;
    }

    console.log(
      `  ${aHora(minuto)} | ${turno.mascota.padEnd(6)} (${turno.tipo.padEnd(8)}) | Llegó ${aHora(turno.minutoLlegada)} | Espera: ${espera} min | ${turno.motivo}`
    );

    editor.agregar(turno.mascota, {
      fecha: `Sábado ${aHora(minuto)}`,
      motivo: turno.motivo,
      veterinario: turno.veterinario,
      costo: turno.costo,
    });

    consultorioLibre = minuto + DURACION;
  }

  if (recepcion.hayEsperando()) {
    minuto = consultorioLibre;
  } else if (idx < pendientes.length) {
    minuto = Math.max(consultorioLibre, pendientes[idx].minutoLlegada);
  }
}

console.log(`\nPromedio espera Urgencias: ${(sumaUrg / contUrg).toFixed(2)} min`);
console.log(`Promedio espera Generales: ${(sumaGen / contGen).toFixed(2)} min\n`);

// ------------------------------------------------------------------
// SECCIÓN 3: Corrección con deshacer y rehacer
// ------------------------------------------------------------------
console.log("3. CORRECCIÓN CON DESHACER Y REHACER");
console.log("----------------------------------------------------");

const atencionEquivocada = {
  fecha: "Sábado 10:25",
  motivo: "Limpieza dental (error en Toby)",
  veterinario: "Dra. Ríos",
  costo: 150000,
};

console.log("  a) La recepcionista agrega por error una limpieza dental a Toby.");
editor.agregar("Toby", atencionEquivocada);
console.log(`     Atenciones en Toby ahora: ${registro.obtenerHistorial("Toby").obtenerTamanio()}`);

console.log("  b) Se ejecuta deshacer() para revertir el error.");
editor.deshacer();
console.log(`     Atenciones en Toby tras deshacer: ${registro.obtenerHistorial("Toby").obtenerTamanio()}`);

console.log("  c) Si se quisiera volver a aplicar temporalmente, rehacer() la restaura.");
editor.rehacer();
console.log(`     Atenciones en Toby tras rehacer: ${registro.obtenerHistorial("Toby").obtenerTamanio()}`);

console.log("  d) Se vuelve a deshacer() y se registra correctamente en Lola.");
editor.deshacer();
editor.agregar("Lola", {
  fecha: "Sábado 10:25",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});
console.log(`     Atenciones en Toby: ${registro.obtenerHistorial("Toby").obtenerTamanio()} | Atenciones en Lola: ${registro.obtenerHistorial("Lola").obtenerTamanio()}\n`);

// ------------------------------------------------------------------
// SECCIÓN 4: Historiales finales
// ------------------------------------------------------------------
console.log("4. HISTORIALES FINALES DE LAS MASCOTAS");
console.log("----------------------------------------------------");

for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  let total = 0;
  historial.recorrer((a) => {
    total += a.costo;
  });

  console.log(`  * ${mascota} (${historial.obtenerTamanio()} atención/es, Total: $${total.toLocaleString("es-CO")}):`);
  historial.recorrer((a) => {
    console.log(`      - ${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString("es-CO")}`);
  });
}

// ------------------------------------------------------------------
// SECCIÓN 5: Búsqueda de un servicio con su ruta y precio de paquete
// ------------------------------------------------------------------
console.log("\n5. BÚSQUEDA DE SERVICIO, RUTA Y PRECIO DE PAQUETE");
console.log("----------------------------------------------------");

const servicio = buscarServicio(catalogo, "Gata");
const ruta = rutaDeServicio(catalogo, "Gata");
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
const paqueteCirugias = precioPaquete(cirugias);
const enRango = serviciosEnRango(catalogo, 80000, 150000);

console.log(`  Servicio buscado: ${servicio.nombre} ($${servicio.precio.toLocaleString("es-CO")})`);
console.log(`  Ruta completa: ${ruta.join(" > ")}`);
console.log(`  Precio paquete "Cirugías" (10% desc.): $${paqueteCirugias.toLocaleString("es-CO")}`);
console.log(`  Servicios entre $80.000 y $150.000 (${enRango.length}): ${enRango.map((s) => s.nombre).join(", ")}`);
console.log("\n====================================================");
