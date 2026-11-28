# Tarea: Mi componente interactivo

## Componente elegido

Gestor de lista de tareas interactivo que permite registrar tareas con nivel de prioridad, alternar su estado entre pendiente y completada, y eliminarlas de la lista sin recargar la pagina.

## Codigo principal

```js
class Tarea {
  constructor(titulo, prioridad) {
    this.titulo = titulo;
    this.prioridad = prioridad;
    this.completada = false;
  }

  alternarEstado() {
    this.completada = !this.completada;
  }

  descripcion() {
    const estado = this.completada ? "[Hecha]" : "[Pendiente]";
    return `${estado} ${this.titulo} (Prioridad: ${this.prioridad})`;
  }
}

formTarea.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const titulo = inputTitulo.value.trim();

  if (titulo === "") {
    mensajeError.textContent = "Escribe un titulo antes de agregar la tarea.";
    return;
  }

  mensajeError.textContent = "";
  const nuevaTarea = new Tarea(titulo, selectPrioridad.value);
  renderizarTarea(nuevaTarea);
  inputTitulo.value = "";
});