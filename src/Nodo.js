// Clase Nodo: es la pieza básica para conectar datos en cadena
class Nodo {
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null;
  }
}

module.exports = Nodo;
