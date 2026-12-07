# Patitas Motor (v1.0)

**Patitas Motor** es el motor de datos en memoria para la clínica veterinaria **Patitas**, desarrollado en JavaScript (Node.js) sin dependencias externas. Implementa desde cero las estructuras de datos y funciones recursivas necesarias para gestionar historiales clínicos, turnos en sala de espera con prioridad de urgencias, deshacer/rehacer cambios y un catálogo anidado de servicios.

## Estructura del proyecto

```text
patitas-motor/
├── demo.js                        # Demostración completa en 5 secciones
├── bitacora.md                    # Diario de diseño, dibujos, trazas y análisis
├── README.md                      # Documentación del producto
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js                # Pieza base de nodos enlazados
│   │   ├── ListaEnlazada.js       # Lista simplemente enlazada (iterativa y recursiva)
│   │   ├── Cola.js                # Cola FIFO basada en nodos
│   │   └── Pila.js                # Pila LIFO basada en nodos
│   ├── dominio/
│   │   ├── RegistroClinico.js     # Un historial (ListaEnlazada) por mascota
│   │   ├── Recepcion.js           # Dos colas: urgencias y consultas generales
│   │   ├── Editor.js              # Deshacer y rehacer sobre RegistroClinico
│   │   └── catalogo.js            # Catálogo anidado y funciones recursivas
│   ├── reporte.js                 # Reporte de historiales digitalizados
│   └── simulacion.js              # Simulación completa de la mañana del sábado
└── pruebas/
    ├── todo.js                    # Suite completa de pruebas (OK / FALLA)
    ├── nodos.js
    ├── lista.js
    ├── cola.js
    ├── editor.js
    ├── catalogo.js
    └── recursivo.js
```

## Estructuras implementadas y su uso en Patitas

- **`Nodo`**: bloque básico con `dato` y `siguiente` reutilizado por la lista, la cola y la pila.
- **`ListaEnlazada`**: guarda el historial clínico de cada mascota en orden cronológico, permitiendo agregar al inicio/final en tiempo constante y corregir registros (buscar, insertar en medio, eliminar).
- **`Cola` (FIFO)**: administra la sala de espera de la recepción para atender por orden de llegada sin el costo de mover elementos de un arreglo (`shift`).
- **`Pila` (LIFO)**: permite deshacer y rehacer cambios en el `Editor` usando dos pilas (`pilaDeshacer` y `pilaRehacer`).
- **Recursión sobre árboles (`catalogo.js`)**: recorre categorías y subcategorías de profundidad variable para contar servicios, listarlos con sangría, buscar rutas y calcular paquetes.

## Cómo ejecutar

Requiere Node.js instalado.

```bash
# 1. Ejecutar la demostración completa (v1.0)
node demo.js

# 2. Ejecutar todas las pruebas automatizadas
node pruebas/todo.js

# 3. Otros scripts disponibles
node src/reporte.js
node src/simulacion.js
```

## Tabla de estructuras, operaciones y complejidad

| Estructura / Módulo | Principio | Uso en Patitas | Operaciones principales | Complejidad (Tiempo) |
| :--- | :--- | :--- | :--- | :--- |
| **`ListaEnlazada`** | Secuencial | Historiales clínicos por mascota | `agregarAlInicio`, `agregarAlFinal`, `estaVacia`, `obtenerTamanio` | **O(1)** |
| **`ListaEnlazada`** | Secuencial | Correcciones y consultas | `recorrer`, `aArreglo`, `buscar`, `insertarDespuesDe`, `eliminar` | **O(n)** |
| **`Cola`** | FIFO | Sala de espera y urgencias (`Recepcion`) | `encolar`, `desencolar`, `verFrente`, `estaVacia`, `tamanio` | **O(1)** |
| **`Pila`** | LIFO | Deshacer y rehacer (`Editor`) | `apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio`, `vaciar` | **O(1)** |
| **`RegistroClinico`** | Mapa (`Map`) | Índice de historiales por mascota | `registrarAtencion`, `obtenerHistorial` | **O(1)** promedio |
| **`catalogo.js`** | Recursión (árbol) | Catálogo de servicios anidado | `contarServicios`, `listarCatalogo`, `profundidad`, `buscarServicio`, `rutaDeServicio`, `precioPaquete`, `serviciosEnRango` | **O(n)** *(n = categorías + servicios)* |
