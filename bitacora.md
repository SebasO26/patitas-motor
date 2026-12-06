# Bitácora - Motor Patitas

Aquí voy registrando lo que entiendo, los dibujos que hago antes de programar y las pruebas de cada MiniReto del proyecto de la clínica veterinaria **Patitas**.

---

## MiniReto 1: La consulta cero (el repositorio y el nodo)

### Cómo imagino la cadena de nodos de Lola
Cada hoja del historial es un **nodo**. Dentro guarda los datos de la atención y una flecha (`siguiente`) que apunta a la atención que viene después. El último nodo apunta a `null` para avisar que ahí se acaba la historia.

```text
cabeza
  |
  v
+--------------------------+     +--------------------------+     +--------------------------+
| 02/02 - Vacunación anual | --> | 15/03 - Control de peso  | --> | 20/05 - Limpieza dental  | --> null
| Dra. Ríos | $85.000      |     | Dr. Gómez | $40.000      |     | Dra. Ríos | $150.000     |
+--------------------------+     +--------------------------+     +--------------------------+
```

### ¿Qué pasó cuando perdí un enlace a propósito?
Cuando puse `n1.siguiente = null`, el recorrido solo imprimió la primera atención (**Vacunación anual**) y terminó de inmediato.

```text
cabeza
  |
  v
+--------------------------+              +--------------------------+     +--------------------------+
| 02/02 - Vacunación anual | --> null     | 15/03 - Control de peso  | --> | 20/05 - Limpieza dental  | --> null
+--------------------------+              +--------------------------+     +--------------------------+
                                           (quedaron sueltos, el while ya no llega aquí)
```

Esto pasa porque en una cadena de nodos no existen posiciones como `[0]`, `[1]` o `[2]`. La única forma de pasar al siguiente elemento es seguir la flecha `siguiente`. Si esa flecha se borra o se apunta a `null`, se corta el camino y todo lo que estaba después queda inaccesible para el recorrido.
