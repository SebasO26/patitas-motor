const Cola = require("../estructuras/Cola");

// Recepcion con dos colas: urgencias tienen prioridad sobre consultas generales
class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrarLlegada(turno) {
    if (turno.tipo === "Urgencia") {
      this.urgencias.encolar(turno);
    } else {
      this.generales.encolar(turno);
    }
  }

  llamarSiguiente() {
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar();
    }
    if (!this.generales.estaVacia()) {
      return this.generales.desencolar();
    }
    return null;
  }

  hayEsperando() {
    return !this.urgencias.estaVacia() || !this.generales.estaVacia();
  }

  totalEsperando() {
    return this.urgencias.tamanio() + this.generales.tamanio();
  }
}

module.exports = Recepcion;
