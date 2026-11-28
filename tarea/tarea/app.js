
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

const listaTareas = document.querySelector("#listaTareas");

const tareasIniciales = [
  new Tarea("Repasar manipulacion del DOM", "Alta"),
  new Tarea("Subir laboratorio a GitHub Pages", "Media")
];

function renderizarTarea(tarea) {
  const li = document.createElement("li");
  const texto = document.createElement("span");
  texto.textContent = tarea.descripcion();
  li.appendChild(texto);
  listaTareas.appendChild(li);
}

tareasIniciales.forEach(renderizarTarea);