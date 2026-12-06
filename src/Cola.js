const Nodo = require("./Nodo");

// Cola FIFO (primero en entrar, primero en salir) basada en nodos
class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.longitud = 0;
  }

  // O(1): agrega al final sin ciclos
  encolar(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }

    this.longitud++;
  }

  // O(1): saca el elemento del frente sin ciclos
  desencolar() {
    if (this.estaVacia()) {
      return null;
    }

    const dato = this.frente.dato;
    this.frente = this.frente.siguiente;
    this.longitud--;

    if (this.frente === null) {
      this.final = null;
    }

    return dato;
  }

  // O(1): mira quien sigue sin sacarlo
  verFrente() {
    if (this.estaVacia()) {
      return null;
    }
    return this.frente.dato;
  }

  // O(1)
  estaVacia() {
    return this.longitud === 0;
  }

  // O(1)
  tamanio() {
    return this.longitud;
  }
}

module.exports = Cola;
