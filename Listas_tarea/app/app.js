const input = document.getElementById("tarea");
const btnAgregar = document.getElementById("btnAgregar");
const contenedor = document.getElementById("tareas");

// Mostrar tareas guardadas
const guardadas = localStorage.getItem("tareas");
if (guardadas !== null) {
  contenedor.innerHTML = guardadas;

  const checks = contenedor.querySelectorAll("input[type='checkbox']");
  checks.forEach(chk => {
    chk.addEventListener("change", () => {
      localStorage.setItem("tareas", contenedor.innerHTML);
    });
  });
}

// Agregar nueva tarea
btnAgregar.addEventListener("click", () => {
  const texto = input.value;
  if (texto !== "") {
    const id = Date.now();
    contenedor.innerHTML += `
      <input type="checkbox" id="${id}">
      <label for="${id}">${texto}</label><br>
    `;
    input.value = "";
    localStorage.setItem("tareas", contenedor.innerHTML);

    const nuevoChk = document.getElementById(id);
    nuevoChk.addEventListener("change", () => {
      localStorage.setItem("tareas", contenedor.innerHTML);
    });
  }
});



