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

  // O(n): devuelve el primer dato que cumpla la condicion, o null si no existe
  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  // O(n): inserta un nodo nuevo despues del primer nodo que cumpla la condicion
  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;

        if (actual === this.cola) {
          this.cola = nuevo;
        }

        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  // O(n): elimina el primer nodo que cumpla la condicion y devuelve su dato
  eliminar(condicion) {
    if (this.estaVacia()) {
      return null;
    }

    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        // Caso 1: eliminar la cabeza
        if (actual === this.cabeza) {
          this.cabeza = actual.siguiente;
          // Si era el unico nodo, la cola tambien queda en null
          if (this.cabeza === null) {
            this.cola = null;
          }
        } else {
          // Caso 2 y 3: nodo intermedio o cola
          anterior.siguiente = actual.siguiente;
          if (actual === this.cola) {
            this.cola = anterior;
          }
        }

        this.tamanio--;
        return actual.dato;
      }

      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }

  // O(1)
  estaVacia() {
    return this.tamanio === 0;
  }

  // O(1)
  obtenerTamanio() {
    return this.tamanio;
  }

  // --- Operaciones recursivas (MiniReto 11) ---

  // Auxiliar recursiva para contar nodos
  _tamanioDesde(nodo) {
    if (nodo === null) {
      return 0;
    }
    return 1 + this._tamanioDesde(nodo.siguiente);
  }

  tamanioRecursivo() {
    return this._tamanioDesde(this.cabeza);
  }

  // Auxiliar recursiva para sumar el costo de las atenciones
  _costoDesde(nodo) {
    if (nodo === null) {
      return 0;
    }
    return (nodo.dato.costo || 0) + this._costoDesde(nodo.siguiente);
  }

  costoTotalRecursivo() {
    return this._costoDesde(this.cabeza);
  }

  // Auxiliar recursiva para buscar un dato
  _buscarDesde(nodo, condicion) {
    if (nodo === null) {
      return null;
    }
    if (condicion(nodo.dato)) {
      return nodo.dato;
    }
    return this._buscarDesde(nodo.siguiente, condicion);
  }

  buscarRecursivo(condicion) {
    return this._buscarDesde(this.cabeza, condicion);
  }

  // Auxiliar recursiva para imprimir de la mas reciente a la mas antigua
  _imprimirAlRevesDesde(nodo, callback) {
    if (nodo === null) {
      return;
    }
    // Primero bajamos hasta el final y al regresar vamos imprimiendo
    this._imprimirAlRevesDesde(nodo.siguiente, callback);
    if (callback) {
      callback(nodo.dato);
    } else {
      console.log(nodo.dato);
    }
  }

  imprimirAlReves(callback) {
    this._imprimirAlRevesDesde(this.cabeza, callback);
  }
}

module.exports = ListaEnlazada;
