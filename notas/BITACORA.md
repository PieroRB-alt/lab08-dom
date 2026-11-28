# Bitacora de JavaScript interactivo

Laboratorio 08: JavaScript Interactivo - DOM, Eventos y Objetos.
Navegador usado: Brave (Chromium)

## Ejercicio 2: Seleccionar y modificar el DOM

| Instruccion | Que cambio en la pantalla | Se mantiene al recargar (Si/No) |
| --- | --- | --- |
| `textContent` desde la consola | El titulo `h1` cambio temporalmente a "Hola desde la consola" | No |
| `textContent` desde `app.js` | El titulo `h1` cambio a "Hola TECSUP" | Si |
| `style.color` | El color del texto del titulo cambio a azul | Si |
| `classList.add` | El parrafo `.mensaje` tomo fondo amarillo con la clase `destacado` | Si |
| `createElement` + `appendChild` | Se agrego el tercer elemento "JavaScript" al final de la lista | Si |

## Ejercicio 3: Evento click

| Tipo de evento | Que accion lo dispara | Cuanto suma por accion |
| --- | --- | --- |
| `click` | Hacer un clic izquierdo sobre el boton | 1 |
| `dblclick` | Hacer doble clic rapido sobre el boton | 1 |
| `mouseover` | Pasar el cursor por encima del boton sin hacer clic | 1 cada vez que entra el cursor |

En la consola, `evento.type` mostro el nombre exacto del evento disparado (por ejemplo `"click"`). Por su parte, `evento.target` mostro la referencia completa al elemento HTML que recibio la accion (`<button id="btnSumar">Sumar 1</button>`).

## Ejercicio 4: Eventos input y submit

| Prueba | Que paso en la pantalla | Se recargo la pagina (Si/No) |
| --- | --- | --- |
| Escribir en el campo nombre | El parrafo de saludo se actualizo en tiempo real letra por letra | No |
| Enviar sin `preventDefault` | El mensaje "Enviado" aparecio un instante y desaparecio junto al texto del campo | Si |
| Enviar con `preventDefault`, correo sin @ | Se mostro "Correo no valido: falta @" en color rojo (clase `error`) | No |
| Enviar con `preventDefault`, correo con @ | Se mostro "Enviado: [correo]" en color normal y se removio la clase `error` | No |

## Ejercicio 5: Clases y objetos

| Objeto | nombre | precio | `conDescuento(0.25)` |
| --- | --- | --- | --- |
| `laptop` | Laptop | 2500 | 1875 |
| `mouse` | Mouse | 45 | 33.75 |
| `teclado` | Teclado | 120 | 90 |
| `monitor` | Monitor | 680 | 510 |

Usar una clase evita duplicar etiquetas HTML a mano y garantiza que todos los productos compartan la misma estructura, formato de precio y logica de descuento. Para mostrar un producto nuevo basta con crear una instancia con `new` y agregarla al arreglo sin modificar el archivo HTML.