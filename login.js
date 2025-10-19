document.getElementById('formLogin').addEventListener('submit', function(e) {
  e.preventDefault();
  const usuario = document.getElementById('usuario').value.trim();
  const clave = document.getElementById('clave').value.trim();
  let usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
  let user = usuarios.find(u => u.usuario === usuario && u.clave === clave);
  if (!user) {
    alert('Usuario o contraseña incorrectos.');
    return;
  }
  localStorage.setItem('usuario', user.usuario);
  localStorage.setItem('perfil', user.perfil);
  localStorage.setItem('nombre', user.nombre);
  localStorage.setItem('apellido', user.apellido);
  window.location.href = "principal.html";
});