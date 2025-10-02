const form = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const mensaje = document.getElementById("mensaje");

function validarPassword(pass) {

  if (pass.length > 8) {
    return "La contraseña debe tener máximo 8 caracteres";
  }

  const regexFormato = /^[a-z][A-Z!@#$%^&*0-9]{1,7}$/;
  if (!regexFormato.test(pass)) {
    return "Debe iniciar con minúscula y los demás ser mayúscula";
  }


  const regexEspecial = /[!@#$%^/&*]/;
  if (!regexEspecial.test(pass)) {
    return "Debe contener al menos un carácter especial";
  }


  for (let i = 0; i < pass.length - 1; i++) {
    if (!isNaN(pass[i]) && !isNaN(pass[i+1])) {
      if (parseInt(pass[i+1]) === parseInt(pass[i]) + 1) {
        return "No debe tener números consecutivos";
      }
    }
  }

  return "ok";
}

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const password = passwordInput.value.trim();
  const resultado = validarPassword(password);

  if (resultado === "ok") {
    mensaje.textContent = "Contraseña válida. Redirigiendo...";
    mensaje.className = "success";

    setTimeout(() => {
      window.location.href = "Home.html"; 
    }, 1000);

  } else {
    mensaje.textContent = resultado;
    mensaje.className = "error";
  }
});


