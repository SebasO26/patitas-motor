# Patitas Motor (v0.2)

**Patitas Motor** es el sistema base de gestión en memoria para la clínica veterinaria **Patitas**. En esta versión `v0.2` integra historiales clínicos, sala de espera con prioridad para urgencias y un editor con deshacer/rehacer.

## Estructuras y módulos incluidos en v0.2

- **`Nodo` (`src/Nodo.js`)**: pieza base para enlazar datos en memoria.
- **`ListaEnlazada` (`src/ListaEnlazada.js`)**: almacena el historial clínico de cada mascota.
- **`RegistroClinico` (`src/RegistroClinico.js`)**: administra los historiales de todas las mascotas.
- **`Cola` (`src/Cola.js`)**: estructura FIFO basada en nodos para los turnos de la sala de espera.
- **`Recepcion` (`src/Recepcion.js`)**: maneja dos colas (urgencias y consultas generales) dando prioridad a urgencias.
- **`Pila` (`src/Pila.js`)**: estructura LIFO basada en nodos.
- **`Editor` (`src/Editor.js`)**: envuelve a `RegistroClinico` con dos pilas para soportar `deshacer()` y `rehacer()`.

## Cómo ejecutar

Requiere Node.js instalado.

```bash
# Reporte de historiales digitalizados (v0.1)
node src/reporte.js

# Simulación completa de la mañana del sábado con urgencias y deshacer (v0.2)
node src/simulacion.js

# Pruebas por módulo
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/editor.js
```
