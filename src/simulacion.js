const Recepcion = require("./dominio/Recepcion");
const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");

// Convierte texto "8:05" a minutos desde las 00:00 (485)
function aMinutos(horaTexto) {
  const [horas, minutos] = horaTexto.split(":").map(Number);
  return horas * 60 + minutos;
}

// Convierte minutos (485) a texto "08:05"
function aHora(minutosTotales) {
  const horas = Math.floor(minutosTotales / 60);
  const minutos = minutosTotales % 60;
  return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

const llegadasSabado = [
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", veterinario: "Dra. Ríos", costo: 85000 },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", veterinario: "Dr. Gómez", costo: 60000 },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", veterinario: "Dra. Ríos", costo: 150000 },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", veterinario: "Dr. Gómez", costo: 35000 },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", veterinario: "Dra. Ríos", costo: 120000 },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", veterinario: "Dr. Gómez", costo: 50000 },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", veterinario: "Dra. Ríos", costo: 180000 },
];

const DURACION_ATENCION = 20;
const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

const pendientes = llegadasSabado.map((item) => ({
  ...item,
  minutoLlegada: aMinutos(item.hora),
}));

let indiceLlegada = 0;
let minutoActual = pendientes[0].minutoLlegada;
let consultorioLibreEn = minutoActual;

let sumaEsperaUrgencias = 0;
let conteoUrgencias = 0;
let sumaEsperaGenerales = 0;
let conteoGenerales = 0;

console.log("=== Simulación completa de la mañana del sábado - Patitas v0.2 ===\n");

while (indiceLlegada < pendientes.length || recepcion.hayEsperando()) {
  while (
    indiceLlegada < pendientes.length &&
    pendientes[indiceLlegada].minutoLlegada <= minutoActual
  ) {
    recepcion.registrarLlegada(pendientes[indiceLlegada]);
    indiceLlegada++;
  }

  if (minutoActual >= consultorioLibreEn && recepcion.hayEsperando()) {
    const turno = recepcion.llamarSiguiente();
    const espera = minutoActual - turno.minutoLlegada;

    if (turno.tipo === "Urgencia") {
      sumaEsperaUrgencias += espera;
      conteoUrgencias++;
    } else {
      sumaEsperaGenerales += espera;
      conteoGenerales++;
    }

    console.log(
      `Atención: ${turno.mascota.padEnd(6)} | ${turno.tipo.padEnd(8)} | Llegó: ${aHora(turno.minutoLlegada)} | Atendido: ${aHora(minutoActual)} | Espera: ${espera} min | Motivo: ${turno.motivo}`
    );

    const atencionTerminada = {
      fecha: `Sábado ${aHora(minutoActual)}`,
      motivo: turno.motivo,
      veterinario: turno.veterinario,
      costo: turno.costo,
    };

    // Simulamos un error de la recepcionista con Max y lo corregimos con deshacer
    if (turno.mascota === "Max") {
      console.log("   [Error simulado] La recepcionista registró la atención de Max en Toby por equivocación.");
      editor.agregar("Toby", atencionTerminada);
      console.log("   [Corrección] Se ejecuta deshacer() para revertir el error en Toby.");
      editor.deshacer();
      console.log("   [Registro correcto] Ahora se guarda la atención en el historial de Max.");
      editor.agregar("Max", atencionTerminada);
    } else {
      editor.agregar(turno.mascota, atencionTerminada);
    }

    consultorioLibreEn = minutoActual + DURACION_ATENCION;
  }

  if (recepcion.hayEsperando()) {
    minutoActual = consultorioLibreEn;
  } else if (indiceLlegada < pendientes.length) {
    minutoActual = Math.max(consultorioLibreEn, pendientes[indiceLlegada].minutoLlegada);
  }
}

// Validación de seguridad: intentar llamar al siguiente cuando la sala ya está vacía
console.log("\n=== Validación de sala vacía ===");
const siguienteVacio = recepcion.llamarSiguiente();
if (siguienteVacio === null) {
  console.log("Aviso: No hay más mascotas esperando en la sala.");
}

const promedioUrgencias = (sumaEsperaUrgencias / conteoUrgencias).toFixed(2);
const promedioGenerales = (sumaEsperaGenerales / conteoGenerales).toFixed(2);

console.log("\n=== Promedios de espera ===");
console.log(`Urgencias (${conteoUrgencias} mascotas): ${promedioUrgencias} minutos`);
console.log(`Generales (${conteoGenerales} mascotas): ${promedioGenerales} minutos`);

console.log("\n=== Historiales actualizados al final de la mañana ===");
for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  console.log(`\nMascota: ${mascota} (${historial.obtenerTamanio()} atención)`);
  historial.recorrer((a) => {
    console.log(`  - ${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString("es-CO")}`);
  });
}
