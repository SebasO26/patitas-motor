const Recepcion = require("./Recepcion");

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
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
];

const DURACION_ATENCION = 20;
const recepcion = new Recepcion();

// Preparamos las llegadas con su hora en minutos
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

console.log("=== Simulación de la mañana del sábado - Patitas ===\n");

while (indiceLlegada < pendientes.length || recepcion.hayEsperando()) {
  // Registramos a todas las mascotas que ya llegaron hasta el minuto actual
  while (
    indiceLlegada < pendientes.length &&
    pendientes[indiceLlegada].minutoLlegada <= minutoActual
  ) {
    recepcion.registrarLlegada(pendientes[indiceLlegada]);
    indiceLlegada++;
  }

  // Si el consultorio esta libre y hay alguien esperando, lo atendemos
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

    consultorioLibreEn = minutoActual + DURACION_ATENCION;
  }

  // Avanzamos el reloj al siguiente evento (cuando se libere el consultorio o llegue alguien)
  if (recepcion.hayEsperando()) {
    minutoActual = consultorioLibreEn;
  } else if (indiceLlegada < pendientes.length) {
    minutoActual = Math.max(consultorioLibreEn, pendientes[indiceLlegada].minutoLlegada);
  }
}

const promedioUrgencias = (sumaEsperaUrgencias / conteoUrgencias).toFixed(2);
const promedioGenerales = (sumaEsperaGenerales / conteoGenerales).toFixed(2);

console.log("\n=== Promedios de espera ===");
console.log(`Urgencias (${conteoUrgencias} mascotas): ${promedioUrgencias} minutos`);
console.log(`Generales (${conteoGenerales} mascotas): ${promedioGenerales} minutos`);
