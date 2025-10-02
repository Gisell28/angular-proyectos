function login(event) {
  event.preventDefault(); 

  let usuario = document.getElementById("usuario").value.trim();
  let password = document.getElementById("password").value.trim();
  let errorMsg = document.getElementById("error-msg");

  errorMsg.textContent = "";

  if (usuario.length < 3) {
    errorMsg.textContent = "El usuario debe tener al menos 3 caracteres.";
    return;
  }

  if (password.length < 6) {
    errorMsg.textContent = "La contraseña debe tener al menos 6 caracteres.";
    return;
  }

  let regexPass = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/;
  if (!regexPass.test(password)) {
    errorMsg.textContent = "La contraseña debe tener mayúsculas, minúsculas y un número.";
    return;
  }

  alert("✅ Bienvenid@ " + usuario);
  window.location.href = "food.html"; 
}
