const nombre = localStorage.getItem("nombre");
document.getElementById("nombreUsuario").textContent = nombre || "Usuario";

const inputs = document.querySelectorAll(".code input");
const mensajeError = document.getElementById("mensajeError");


const flujo = localStorage.getItem("flujo");
const codigoGuardado = localStorage.getItem("codigo_guardado");

const btnGenerarNuevo = document.getElementById("btnGenerarCodigo");
btnGenerarNuevo.style.display = "inline-block";


inputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    if (input.value.length === 1 && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
    mensajeError.textContent = ""; 
  });
});

document.querySelector(".btn").addEventListener("click", () => {
  const ingresado = Array.from(inputs)
    .map((i) => i.value)
    .join("");

  if (ingresado === codigoGuardado) {
    mensajeError.textContent = "";
    window.location.href = "/Tarjeta/views/home_principal.html";
  } else {
    mensajeError.textContent = " El código ingresado es incorrecto";
  }
});

btnGenerarNuevo.addEventListener("click", () => {
  localStorage.setItem("flujo", "nuevo_codigo");
  window.location.href = "/Tarjeta/views/code.html";
});
