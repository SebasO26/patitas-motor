const Nodo = require("./Nodo");

// Lista simplemente enlazada con referencia a cabeza, cola y tamanio
class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  // O(1): usa directamente this.cola sin recorrer la lista
  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }

    this.tamanio++;
  }

  // O(1): enlaza el nuevo nodo antes de this.cabeza sin recorrer la lista
  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }

    this.tamanio++;
  }

  // O(n): recorre todos los nodos y ejecuta la funcion recibida
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // O(n): devuelve un arreglo con todos los datos en orden
  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => {
      resultado.push(dato);
    });
    return resultado;
  }

  // O(1)
  estaVacia() {
    return this.tamanio === 0;
  }

  // O(1)
  obtenerTamanio() {
    return this.tamanio;
  }
}

module.exports = ListaEnlazada;
