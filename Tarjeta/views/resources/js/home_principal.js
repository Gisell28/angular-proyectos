document.addEventListener("DOMContentLoaded", () => {
  const nombre = localStorage.getItem("nombreUsuario");
  const saldo = localStorage.getItem("saldoInicial");

  document.getElementById("nombre").textContent = nombre || "Usuario";
  document.getElementById("saldo").textContent = saldo || "$0";
});
