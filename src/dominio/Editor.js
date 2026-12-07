const Pila = require("../estructuras/Pila");

// Envuelve al RegistroClinico para poder deshacer y rehacer cambios
class Editor {
  constructor(registro) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({
      tipo: "agregar",
      mascota,
      atencion,
    });
    // Cualquier accion nueva borra la posibilidad de rehacer lo anterior
    this.pilaRehacer.vaciar();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (!historial || historial.estaVacia()) {
      return null;
    }

    // Guardamos que dato estaba antes para poder restaurarlo en su mismo lugar
    let datoAnterior = null;
    let actual = historial.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        break;
      }
      datoAnterior = actual.dato;
      actual = actual.siguiente;
    }

    const eliminada = historial.eliminar(condicion);
    if (eliminada === null) {
      return null;
    }

    this.pilaDeshacer.apilar({
      tipo: "eliminar",
      mascota,
      atencion: eliminada,
      datoAnterior,
    });
    this.pilaRehacer.vaciar();
    return eliminada;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return null;
    }

    const accion = this.pilaDeshacer.desapilar();
    const historial = this.registro.obtenerHistorial(accion.mascota);

    if (accion.tipo === "agregar") {
      if (historial) {
        historial.eliminar((a) => a === accion.atencion);
      }
    } else if (accion.tipo === "eliminar") {
      if (accion.datoAnterior === null) {
        historial.agregarAlInicio(accion.atencion);
      } else {
        const insertado = historial.insertarDespuesDe(
          (a) => a === accion.datoAnterior,
          accion.atencion
        );
        if (!insertado) {
          historial.agregarAlFinal(accion.atencion);
        }
      }
    }

    this.pilaRehacer.apilar(accion);
    return accion;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return null;
    }

    const accion = this.pilaRehacer.desapilar();
    const historial = this.registro.obtenerHistorial(accion.mascota);

    if (accion.tipo === "agregar") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else if (accion.tipo === "eliminar") {
      if (historial) {
        historial.eliminar((a) => a === accion.atencion);
      }
    }

    this.pilaDeshacer.apilar(accion);
    return accion;
  }
}

module.exports = Editor;
