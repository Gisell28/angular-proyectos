document.addEventListener("DOMContentLoaded", () => {
  const saldoInput = document.getElementById("saldo");
  const nombreInput = document.getElementById("nombre");
  const btnSiguiente = document.getElementById("btnSiguiente");

  saldoInput.addEventListener("input", () => {
    let valor = saldoInput.value.replace(/\D/g, "");
    if (valor) {
      valor = new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        currencyDisplay: "code",
        minimumFractionDigits: 0,
      }).format(valor);
    }
    saldoInput.value = valor;
  });

  btnSiguiente.addEventListener("click", () => {
    const nombre = nombreInput.value;
    const saldo = saldoInput.value;

    localStorage.setItem("nombreUsuario", nombre);
    localStorage.setItem("saldoInicial", saldo);

    console.clear();
    console.log(" Nombre ingresado:", nombre);
    console.log(" Saldo ingresado:", saldo);

    window.location.href = "/Tarjeta/views/ingresar_code.html";
  });
});
