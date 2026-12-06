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

---

## MiniReto 2: El historial clínico como lista enlazada

### Dibujos previos: qué cambia al insertar

#### 1. Agregar al final (`agregarAlFinal`)
- **Lista vacía:** como no hay nada todavía, tanto `cabeza` como `cola` pasan a apuntar al nuevo nodo.
```text
Antes:   cabeza -> null,  cola -> null
Después: cabeza -> [A] -> null
                   ^
                  cola
```
- **Lista con un nodo:** el único nodo conecta su `siguiente` al nuevo nodo, y `cola` se mueve al nuevo nodo. `cabeza` no se toca.
```text
Antes:   cabeza, cola -> [A] -> null
Después: cabeza -> [A] -> [B] -> null
                           ^
                          cola
```
- **Lista con varios nodos:** solo conecto `cola.siguiente` al nuevo nodo y muevo `cola` hacia allá. No hace falta recorrer nada.
```text
Antes:   cabeza -> [A] -> [B] -> null   (cola en B)
Después: cabeza -> [A] -> [B] -> [C] -> null   (cola en C)
```

#### 2. Agregar al inicio (`agregarAlInicio`)
- **Lista vacía:** igual que al final, `cabeza` y `cola` apuntan al nuevo nodo.
```text
Antes:   cabeza -> null,  cola -> null
Después: cabeza, cola -> [A] -> null
```
- **Lista con un nodo:** primero hago que `nuevo.siguiente` apunte a la `cabeza` actual (para no perder la lista) y luego muevo `cabeza` al nuevo nodo. `cola` se queda donde estaba.
```text
Antes:   cabeza, cola -> [B] -> null
Después: cabeza -> [A] -> [B] -> null   (cola sigue en B)
```
- **Lista con varios nodos:** el nuevo nodo apunta a la cabeza vieja y se convierte en la nueva cabeza.
```text
Antes:   cabeza -> [B] -> [C] -> null   (cola en C)
Después: cabeza -> [A] -> [B] -> [C] -> null   (cola sigue en C)
```

### Complejidad de cada método
- `agregarAlFinal(dato)`: **O(1)** porque tengo guardada la referencia `cola` y voy directo al último nodo.
- `agregarAlInicio(dato)`: **O(1)** porque solo cambio un par de flechas en `cabeza`.
- `recorrer(callback)`: **O(n)** porque pasa por cada nodo uno por uno.
- `aArreglo()`: **O(n)** porque también recorre toda la lista para armar el arreglo.
- `estaVacia()`: **O(1)** porque solo revisa si `tamanio === 0`.
- `obtenerTamanio()`: **O(1)** porque devuelve el contador que ya mantengo actualizado.
