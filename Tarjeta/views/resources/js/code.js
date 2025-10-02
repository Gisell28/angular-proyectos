let codigoActual = "";

function generarCodigo() {
  codigoActual = "";
  for (let i = 0; i < 5; i++) {
    codigoActual += Math.floor(Math.random() * 10);
  }
  document.getElementById("otp").textContent = codigoActual;
}

let tiempo = 10;
function actualizarContador() {
  document.getElementById("countdown").textContent = tiempo;
  tiempo--;
  if (tiempo < 0) {
    tiempo = 10;
    generarCodigo();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const flujo = localStorage.getItem("flujo");
  const btnSiguiente = document.getElementById("btnSiguiente");

  if (flujo === "nuevo_codigo") {
    // Si vienes desde Generar nuevo código
    btnSiguiente.style.display = "inline-block";
    btnSiguiente.addEventListener("click", () => {
      localStorage.setItem("codigo_guardado", codigoActual);
      localStorage.setItem("flujo", "desde_code_final");
      window.location.href = "/views/ingresar_code.html";
    });
  } else {
    // Primera vez
    btnSiguiente.style.display = "inline-block";
    btnSiguiente.addEventListener("click", () => {
      localStorage.setItem("codigo_guardado", codigoActual);
      localStorage.setItem("flujo", "desde_code_inicial");
      window.location.href = "/views/datos_presonales.html";
    });
  }
});

generarCodigo();
setInterval(actualizarContador, 1000);
