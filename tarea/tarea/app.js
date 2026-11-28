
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

const formTarea = document.querySelector("#formTarea");
const inputTitulo = document.querySelector("#tituloTarea");
const selectPrioridad = document.querySelector("#prioridadTarea");
const mensajeError = document.querySelector("#mensajeError");
const listaTareas = document.querySelector("#listaTareas");

function renderizarTarea(tarea) {
  const li = document.createElement("li");
  const texto = document.createElement("span");
  texto.textContent = tarea.descripcion();

  const contenedorBotones = document.createElement("div");
  contenedorBotones.classList.add("acciones");

  // Evento click 1: modificar el estado del objeto y el DOM
  const btnCompletar = document.createElement("button");
  btnCompletar.textContent = "Completar";
  btnCompletar.addEventListener("click", () => {
    tarea.alternarEstado();
    texto.textContent = tarea.descripcion();
    li.classList.toggle("completada");
    btnCompletar.textContent = tarea.completada ? "Desmarcar" : "Completar";
  });

  // Evento click 2: eliminar el elemento del DOM
  const btnBorrar = document.createElement("button");
  btnBorrar.textContent = "Borrar";
  btnBorrar.addEventListener("click", () => {
    li.remove();
  });

  contenedorBotones.appendChild(btnCompletar);
  contenedorBotones.appendChild(btnBorrar);
  li.appendChild(texto);
  li.appendChild(contenedorBotones);
  listaTareas.appendChild(li);
}

// Datos iniciales creados con la clase
const tareasIniciales = [
  new Tarea("Repasar manipulacion del DOM", "Alta"),
  new Tarea("Subir laboratorio a GitHub Pages", "Media")
];
tareasIniciales.forEach(renderizarTarea);

// Evento submit: validar y agregar una nueva instancia de Tarea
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
  inputTitulo.focus();
});