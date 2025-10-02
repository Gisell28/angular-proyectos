document.getElementById("comidaForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombreComida").value.trim();
  const hora = document.getElementById("horaComida").value;
  const calorias = document.getElementById("caloriasComida").value;

  const lista = document.getElementById("listaComidas");
  const item = document.createElement("li");
  item.className = "list-group-item";
  item.textContent = `${nombre} - ${hora} - ${calorias} kcal`;
  lista.appendChild(item);

  this.reset();
});
