document.getElementById('formRegistro').addEventListener('submit', function(e) {
  e.preventDefault();
  const usuario = document.getElementById('usuario').value.trim();
  const clave = document.getElementById('clave').value.trim();
  const nombre = document.getElementById('nombre').value.trim();
  const apellido = document.getElementById('apellido').value.trim();
  const perfil = document.getElementById('perfil').value;
  let usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
  if (usuarios.find(u => u.usuario === usuario)) {
    alert('El usuario ya existe.');
    return;
  }
  usuarios.push({usuario, clave, nombre, apellido, perfil});
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
  alert('Usuario registrado correctamente.');
  window.location.href = "login.html";
});