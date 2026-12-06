const Nodo = require("./Nodo");

// Pila LIFO (ultimo en entrar, primero en salir) construida con nodos
class Pila {
  constructor() {
    this.tope = null;
    this.longitud = 0;
  }

  // O(1): agrega un nodo arriba del tope actual
  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this.longitud++;
  }

  // O(1): quita y devuelve el nodo del tope
  desapilar() {
    if (this.estaVacia()) {
      return null;
    }

    const dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.longitud--;
    return dato;
  }

  // O(1): mira el dato del tope sin quitarlo
  verTope() {
    if (this.estaVacia()) {
      return null;
    }
    return this.tope.dato;
  }

  // O(1)
  estaVacia() {
    return this.longitud === 0;
  }

  // O(1)
  tamanio() {
    return this.longitud;
  }

  // O(1): limpia toda la pila
  vaciar() {
    this.tope = null;
    this.longitud = 0;
  }
}

module.exports = Pila;
