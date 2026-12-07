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

---

## MiniReto 3: Corregir el historial sin romper la cadena

### Dibujos de los tres casos al eliminar un nodo

#### 1. Eliminar la cabeza
Simplemente muevo `cabeza` al segundo nodo. Si ese nodo era el único de la lista, entonces `cabeza` y `cola` quedan en `null`.
```text
Antes:   cabeza -> [A] -> [B] -> [C] -> null
Después:           cabeza -> [B] -> [C] -> null
```

#### 2. Eliminar un nodo intermedio
Uso dos referencias mientras recorro: `anterior` y `actual`. Cuando encuentro el que quiero borrar, hago que `anterior.siguiente` salte a `actual` y apunte directo al que venía después.
```text
Antes:   [A] -> [B] -> [C] -> null
          ^      ^
      anterior actual

Después: [A] --------> [C] -> null
```

#### 3. Eliminar la cola
Hago que el penúltimo nodo (`anterior`) apunte a `null` y actualizo `cola` para que ahora sea `anterior`.
```text
Antes:   [A] -> [B] -> [C] -> null   (cola en C)
                 ^      ^
             anterior actual

Después: [A] -> [B] -> null          (cola en B, y B.siguiente es null)
```

### Complejidad de las nuevas operaciones
- `buscar(condicion)`: **O(n)** porque en el peor caso toca revisar desde la cabeza hasta el final.
- `insertarDespuesDe(condicion, dato)`: **O(n)** porque primero hay que buscar el nodo de referencia; una vez encontrado, cambiar las flechas es inmediato.
- `eliminar(condicion)`: **O(n)** porque hay que recorrer la lista para encontrar el nodo y saber cuál es su `anterior`.

### ¿Por qué eliminar la cola necesita recorrer toda la lista?
Aunque tengo la referencia directa a `cola`, en una lista **simplemente enlazada** las flechas solo van hacia adelante. Eso significa que desde la cola no puedo "mirar hacia atrás" para saber cuál es el penúltimo nodo. Como necesito que el penúltimo nodo ahora apunte a `null` y se vuelva la nueva cola, no me queda otra que arrancar desde `cabeza` y caminar hasta llegar al nodo que está justo antes de la cola.

---

## MiniReto 4: Patitas v0.1 (historiales completos)

En este reto junté la lista enlazada dentro de `RegistroClinico` para que cada mascota tenga su propio historial separado, y armé `src/reporte.js` para ver todos los historiales, sus totales (Lola \$275.000, Toby \$265.000, Mía \$280.000) y la vacunación encontrada con `buscar`.

### Comparación: ListaEnlazada vs. Arreglo

| Operación | ListaEnlazada (con cabeza y cola) | Arreglo en JS | Comentario sencillo |
| :--- | :---: | :---: | :--- |
| Agregar al final | **O(1)** | **O(1)** (amortizado) | Las dos son rápidas al final. |
| Agregar al inicio | **O(1)** | **O(n)** | El arreglo tiene que correr todos los elementos una posición. |
| Acceder a la atención número `k` | **O(n)** | **O(1)** | El arreglo va directo al índice `k`; la lista tiene que caminar desde la cabeza. |
| Buscar un dato | **O(n)** | **O(n)** | En ambas toca revisar uno por uno hasta encontrarlo. |
| Eliminar la primera | **O(1)** | **O(n)** | La lista solo mueve `cabeza`; el arreglo (`shift`) corre todo lo que queda. |

En resumen: si necesito agregar o quitar mucho al principio o crecer dinámicamente sin mover elementos, conviene la lista enlazada; si necesito saltar seguido a una posición exacta por número, conviene el arreglo.

---

## MiniReto 5: La sala de espera (una cola de turnos)

### Dibujo de la cola con `frente` y `final`
Primero encolo a **Lola**, luego a **Toby** y luego a **Mía**:
```text
frente                               final
  |                                    |
  v                                    v
[Lola] ------> [Toby] ------> [Mía] -> null
```

Ahora desencolo una vez (sale Lola, que fue la primera en llegar):
```text
               frente                final
                 |                     |
                 v                     v
               [Toby] ------> [Mía] -> null
```

Si sigo desencolando hasta vaciar la cola, tanto `frente` como `final` quedan en `null`.

### Comparación real con 100.000 turnos
Ejecutando `node pruebas/cola.js` con 100.000 turnos:
- **Cola con nodos (`encolar` + `desencolar`):** ~16 ms (`15.993 ms`)
- **Arreglo con `push` + `shift`:** ~379 ms (`379.383 ms`)

| Operación | Cola con nodos | Arreglo (`push` / `shift`) |
| :--- | :---: | :---: |
| Encolar (entrar al final) | **O(1)** | **O(1)** amortizado |
| Desencolar (sacar el primero) | **O(1)** | **O(n)** |
| Ver el frente | **O(1)** | **O(1)** |
| Saber si está vacía / tamaño | **O(1)** | **O(1)** |

### ¿Por qué hay tanta diferencia?
En mi `Cola` con nodos, sacar al primero solo consiste en mover la flecha `frente` al siguiente nodo; no importa si hay 5 o 100.000 turnos esperando, siempre hace el mismo paso. En cambio, en un arreglo, cuando llamas a `shift()` para quitar el elemento de la posición `0`, JavaScript tiene que correr todos los demás elementos un lugar hacia la izquierda. Hacer eso 100.000 veces se vuelve mucho más lento.

---

## MiniReto 6: Urgencias primero

### Cálculo a mano de la mañana del sábado (antes de programar)
Hay un solo consultorio y cada atención dura 20 minutos. Solo se puede atender a quien ya llegó, y siempre pasan primero las urgencias.

| Orden | Mascota | Tipo | Hora llegada | Hora atención | Minutos de espera | Qué había en las colas al llamarlo |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| 1 | Toby | General | 08:00 | 08:00 | 0 | Urgencias: [] · Generales: [Toby] |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 10 | Urgencias: [Luna] · Generales: [Max, Simón] |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 15 | Urgencias: [Kira] · Generales: [Max, Simón, Nala] |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 0 | Urgencias: [Rocky] · Generales: [Max, Simón, Nala] |
| 5 | Max | General | 08:05 | 09:20 | 75 | Urgencias: [] · Generales: [Max, Simón, Nala] |
| 6 | Simón | General | 08:20 | 09:40 | 80 | Urgencias: [] · Generales: [Simón, Nala] |
| 7 | Nala | General | 08:40 | 10:00 | 80 | Urgencias: [] · Generales: [Nala] |

**Promedios a mano:**
- **Urgencias:** `(10 + 15 + 0) / 3 = 8.33 minutos`.
- **Generales:** `(0 + 75 + 80 + 80) / 4 = 58.75 minutos`.

### Comparación con el programa
Al ejecutar `node src/simulacion.js`, el orden, las horas de atención, las esperas y los dos promedios coincidieron exactamente con mi cálculo manual. La clave fue registrar primero a las mascotas que llegan en un minuto dado (por ejemplo Rocky a las 9:00) antes de decidir a quién llamar cuando el consultorio se desocupa a esa misma hora.

---

## MiniReto 7: Deshacer y rehacer (la pila)

### ¿Por qué construí la `Pila` con nodos?
Elegí construir `Pila` usando mi clase `Nodo` por dos razones sencillas: primero, porque así reutilizo la misma pieza base que ya uso en `ListaEnlazada` y `Cola`; y segundo, porque apilar y desapilar en el tope son siempre **O(1)** exactos, solo moviendo la referencia `tope` sin depender de redimensionar un arreglo.

### Traza de los 8 pasos en el Editor
*(En cada pila, el elemento más a la izquierda es el tope).*

| Paso | Operación | Historial de Lola | Pila de deshacer | Pila de rehacer |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `agregar A` | `[A]` | `[agregar(A)]` | `[]` |
| 2 | `agregar B` | `[A, B]` | `[agregar(B), agregar(A)]` | `[]` |
| 3 | `eliminar A` | `[B]` | `[eliminar(A), agregar(B), agregar(A)]` | `[]` |
| 4 | `deshacer` | `[A, B]` | `[agregar(B), agregar(A)]` | `[eliminar(A)]` |
| 5 | `deshacer` | `[A]` | `[agregar(A)]` | `[agregar(B), eliminar(A)]` |
| 6 | `rehacer` | `[A, B]` | `[agregar(B), agregar(A)]` | `[eliminar(A)]` |
| 7 | `agregar C` | `[A, B, C]` | `[agregar(C), agregar(B), agregar(A)]` | `[]` *(se vacía)* |
| 8 | `rehacer` | `[A, B, C]` | `[agregar(C), agregar(B), agregar(A)]` | `[]` *(no hace nada)* |

En el paso 7, como se hizo una acción nueva (`agregar C`), la pila de rehacer se vació por completo. Por eso en el paso 8 llamar a `rehacer()` devolvió `null` y no cambió nada, justo como pasa en cualquier editor de texto.

---

## MiniReto 8: Patitas v0.2 (la recepción completa)

En este reto junté todo lo construido hasta ahora dentro de `src/simulacion.js`: los pacientes llegan a `Recepcion`, se atienden respetando la prioridad de urgencias, cada atención se guarda en el historial usando `Editor`, simulé una equivocación de la recepcionista con Max (que se corrigió con `deshacer()`) y agregué un aviso seguro cuando la sala queda vacía.

### Resumen de estructuras del motor (v0.2)

| Estructura | Principio | Uso en Patitas | Operaciones principales y complejidad |
| :--- | :--- | :--- | :--- |
| `ListaEnlazada` | Secuencial | Guardar el historial clínico de cada mascota | `agregarAlInicio` O(1), `agregarAlFinal` O(1), `buscar` O(n), `insertarDespuesDe` O(n), `eliminar` O(n), `recorrer` O(n) |
| `Cola` | FIFO (primero en entrar, primero en salir) | Organizar turnos en la sala de espera (urgencias y generales) | `encolar` O(1), `desencolar` O(1), `verFrente` O(1), `estaVacia` O(1), `tamanio` O(1) |
| `Pila` | LIFO (último en entrar, primero en salir) | Soportar deshacer y rehacer en el `Editor` de historiales | `apilar` O(1), `desapilar` O(1), `verTope` O(1), `estaVacia` O(1), `tamanio` O(1) |

---

## MiniReto 9: El catálogo de servicios anidado

### Diseño de las tres funciones recursivas (antes de programar)

1. **`contarServicios(categoria)`**
   - **Caso base:** implícito; cuando `subcategorias` está vacío, el ciclo `for...of` no corre y solo devuelve `categoria.servicios.length`.
   - **Reducción:** llamar a `contarServicios(sub)` para cada subcategoría (cada subcategoría es un pedazo más pequeño del catálogo).
   - **Combinación:** sumar los servicios propios con lo que devuelve cada llamada recursiva.

2. **`listarCatalogo(categoria, nivel)`**
   - **Caso base:** implícito; cuando no hay subcategorías termina después de imprimir el nombre y los servicios de esa categoría.
   - **Reducción:** llamar a `listarCatalogo(sub, nivel + 1)` para cada subcategoría.
   - **Combinación:** imprimir cada nivel con `"  ".repeat(nivel)` para que visualmente quede ordenada la jerarquía.

3. **`profundidad(categoria)`**
   - **Caso base:** si `categoria.subcategorias.length === 0`, la profundidad es `1`.
   - **Reducción:** calcular `profundidad(sub)` en cada subcategoría.
   - **Combinación:** tomar la profundidad máxima entre las subcategorías y sumarle `1` (por el nivel actual).

### Traza de la pila de llamadas: `contarServicios` sobre "Cirugías"
```text
1. Entra contarServicios("Cirugías") -> servicios propios = 0, entra a subcategorías
   [Pila: Cirugías]
2. Entra contarServicios("Esterilización") -> servicios propios = 2, subcategorias = []
   [Pila: Cirugías -> Esterilización]
3. Sale contarServicios("Esterilización") -> devuelve 2 (total en Cirugías = 0 + 2 = 2)
   [Pila: Cirugías]
4. Entra contarServicios("Limpieza dental") -> servicios propios = 1, subcategorias = []
   [Pila: Cirugías -> Limpieza dental]
5. Sale contarServicios("Limpieza dental") -> devuelve 1 (total en Cirugías = 2 + 1 = 3)
   [Pila: Cirugías]
6. Sale contarServicios("Cirugías") -> devuelve 3
   [Pila: vacía]
```

Al agregar la subcategoría `"Oftalmología"` dentro de `"Especializada"`, las tres funciones pasaron automáticamente de 9 a 10 servicios y de profundidad 3 a 4 sin cambiar una sola línea de código.

---

## MiniReto 10: Buscar en profundidad (rutas y paquetes)

### El error más común: aplicar el descuento en cada llamada recursiva
Si en vez de separar la suma (`sumarPrecios`) del descuento (`precioPaquete`), yo hubiera aplicado el 10 % de descuento dentro de la misma función recursiva, pasaría esto con **"Cirugías"**:

- **Forma correcta (descuento una sola vez al final):**
  - Esterilización: \$280.000 + \$350.000 = \$630.000
  - Limpieza dental: \$150.000
  - Total de Cirugías: \$630.000 + \$150.000 = \$780.000
  - Descuento del 10 % al final: \$780.000 × 0.9 = **\$702.000**

- **Forma incorrecta (descuento en cada llamada):**
  - Esterilización aplica 10 %: \$630.000 × 0.9 = \$567.000
  - Limpieza dental aplica 10 %: \$150.000 × 0.9 = \$135.000
  - Cirugías suma (\$567.000 + \$135.000 = \$702.000) y **vuelve a aplicar** otro 10 %: \$702.000 × 0.9 = **\$631.800**

El resultado sale mal porque se termina aplicando descuento sobre descuento (en vez de 10 %, dio un 19 % real) y la clínica perdería \$70.200 en ese paquete. Por eso es mucho mejor dejar una función auxiliar que solo sume, y aplicar el descuento únicamente al final.

---

## MiniReto 11: El historial, de forma recursiva

### ¿Por qué `imprimirAlReves()` funciona sin arreglos ni pilas?
Porque JavaScript ya tiene su propia **pila de llamadas** (call stack). Cuando `imprimirAlReves` entra al primer nodo, **todavía no imprime nada**: primero llama a la función con el siguiente nodo, y así hasta llegar al final (`null`). Cuando empieza a devolverse, las llamadas van saliendo en orden inverso (la última que entró es la primera que sale, igual que una pila LIFO), así que imprime primero la atención más reciente y al final la más antigua.

### ¿Qué pasó con las 100.000 atenciones?
Al ejecutar `listaGigante.tamanioRecursivo()` con 100.000 nodos, el programa lanzó:
`RangeError: Maximum call stack size exceeded`

Esto ocurre porque cada llamada recursiva se queda abierta esperando en la pila de llamadas hasta llegar al último nodo. Con 100.000 nodos, se necesitan 100.000 espacios en memoria (`O(n)` de memoria en la pila), y eso supera el límite de llamadas anidadas que permite Node.js.

### Comparación: versión iterativa vs. versión recursiva

| Operación | Iterativa (Tiempo) | Iterativa (Memoria) | Recursiva (Tiempo) | Recursiva (Memoria) |
| :--- | :---: | :---: | :---: | :---: |
| Obtener tamaño | **O(1)** *(con contador)* / O(n) | **O(1)** | **O(n)** | **O(n)** *(pila de llamadas)* |
| Costo total | **O(n)** | **O(1)** | **O(n)** | **O(n)** *(pila de llamadas)* |
| Buscar | **O(n)** | **O(1)** | **O(n)** | **O(n)** *(pila de llamadas)* |
| Imprimir al revés | **O(n)** *(usando pila extra)* | **O(n)** | **O(n)** | **O(n)** *(pila de llamadas)* |

### Decisión oficial para el motor Patitas
- **`obtenerTamanio()`, `buscar()` y recorrido de costo total:** dejo las **versiones iterativas** como oficiales porque usan memoria constante **O(1)** y nunca se rompen aunque un historial crezca muchísimo (además `obtenerTamanio()` con contador es **O(1)** en tiempo).
- **`imprimirAlReves()`:** dejo la **versión recursiva** para los historiales de las mascotas porque el código es muy corto, claro y un paciente veterinario en la vida real tiene decenas de atenciones (nunca 100.000). Para listas gigantes, tocaría usar un ciclo con una pila explícita.

---

## MiniReto 12: Patitas v1.0 (cierre de la semana)

### Resumen de lo que construí en cada MiniReto
1. **MiniReto 1:** Creé el proyecto, el repositorio en GitHub y la clase `Nodo`. Entendí con un ejemplo real de Lola cómo se enlazan nodos a mano y qué pasa si se rompe una flecha.
2. **MiniReto 2:** Encapsulé los nodos en `ListaEnlazada` con `cabeza`, `cola` y `tamanio`, logrando insertar al inicio y al final en `O(1)`.
3. **MiniReto 3:** Agregué `buscar`, `insertarDespuesDe` y `eliminar` cuidando todos los casos borde (lista vacía, único nodo, cabeza y cola).
4. **MiniReto 4 (v0.1):** Construí `RegistroClinico` y `reporte.js` para manejar varias mascotas y comparé la lista enlazada contra un arreglo.
5. **MiniReto 5:** Reutilicé `Nodo` para hacer `Cola` (FIFO) y comprobé con 100.000 turnos cuánto más rápida es frente a un arreglo con `shift()`.
6. **MiniReto 6:** Creé `Recepcion` con dos colas (urgencias y generales) y simulé la mañana del sábado verificando a mano y en código los tiempos de espera.
7. **MiniReto 7:** Creé `Pila` (LIFO) y `Editor` con dos pilas para poder deshacer y rehacer cambios en los historiales.
8. **MiniReto 8 (v0.2):** Integré recepción, editor e historiales en una simulación completa, incluyendo un error simulado corregido con `deshacer()` y validación de sala vacía.
9. **MiniReto 9:** Usé recursión para recorrer el catálogo anidado de servicios (contar, listar con sangría y medir profundidad).
10. **MiniReto 10:** Amplié el catálogo con búsqueda temprana, rutas completas, paquetes con 10 % de descuento aplicado una sola vez y filtro por rango de precios.
11. **MiniReto 11:** Probé versiones recursivas sobre `ListaEnlazada`, vi el desbordamiento de pila con 100.000 nodos y decidí qué versiones dejar como oficiales.
12. **MiniReto 12 (v1.0):** Organicé el código en `src/estructuras/` y `src/dominio/`, creé `demo.js`, armé las pruebas finales en `pruebas/todo.js` y dejé lista la documentación en `README.md`.

### Qué estructura elegí para cada problema y por qué
- **Historiales clínicos → `ListaEnlazada`:** porque cada mascota va sumando atenciones sin límite fijo y a veces hay que insertar atenciones viejas al inicio o corregir registros en medio sin mover todo un arreglo.
- **Sala de espera y urgencias → `Cola` (dos colas en `Recepcion`):** porque en una sala de espera siempre pasa primero quien llegó antes (FIFO), y con nodos sacar al frente siempre cuesta `O(1)`. Usar dos colas separadas resuelve las urgencias de forma muy simple y ordenada.
- **Deshacer y rehacer → `Pila` (dos pilas en `Editor`):** porque siempre se revierte la última acción que se hizo (LIFO), y mover acciones entre la pila de deshacer y la de rehacer resuelve el comportamiento exacto de un editor.
- **Catálogo de servicios → Recursión sobre objetos anidados:** porque una categoría puede tener subcategorías a cualquier profundidad, y la recursión permite recorrer todo sin escribir ciclos fijos por nivel.
