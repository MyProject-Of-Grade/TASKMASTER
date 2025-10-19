function logout() {
  localStorage.removeItem('usuario');
  localStorage.removeItem('perfil');
  localStorage.removeItem('nombre');
  localStorage.removeItem('apellido');
}
window.onload = function() {
  const usuario = localStorage.getItem('usuario');
  const perfil = localStorage.getItem('perfil');
  if (!usuario) window.location.href = "login.html";
  document.getElementById('bienvenida').textContent = `Bienvenido ${usuario} (${perfil})`;
  if (perfil === "maestro") {
    document.getElementById('accionesMaestro').style.display = "block";
  } else {
    document.getElementById('accionesEstudiante').style.display = "block";
  }
};