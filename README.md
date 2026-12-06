# Patitas Motor (v0.1)

**Patitas Motor** es el sistema base de datos en memoria para la clínica veterinaria **Patitas**. Permite guardar y consultar los historiales clínicos de las mascotas usando estructuras de datos construidas desde cero en JavaScript (Node.js).

## Estructuras incluidas en v0.1

- **`Nodo` (`src/Nodo.js`)**: unidad mínima que guarda una atención y la referencia al siguiente nodo.
- **`ListaEnlazada` (`src/ListaEnlazada.js`)**: historial clínico dinámico con referencias a `cabeza`, `cola` y `tamanio`. Soporta inserción al inicio y al final en `O(1)`, recorrido, búsqueda, inserción intermedia y eliminación.
- **`RegistroClinico` (`src/RegistroClinico.js`)**: administra una `ListaEnlazada` por cada mascota usando un `Map`.

## Cómo ejecutar

Requiere Node.js instalado.

```bash
# Probar nodos enlazados manualmente
node pruebas/nodos.js

# Probar la lista enlazada y sus casos borde
node pruebas/lista.js

# Generar el reporte de historiales clínicos (v0.1)
node src/reporte.js
```
