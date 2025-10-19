function obtenerCursos() {
  return JSON.parse(localStorage.getItem('cursos') || '[]');
}
function guardarCursos(cursos) {
  localStorage.setItem('cursos', JSON.stringify(cursos));
}
function mostrarCursos() {
  const usuario = localStorage.getItem('usuario');
  const perfil = localStorage.getItem('perfil');
  let cursos = obtenerCursos();
  let html = "<ul>";
  cursos.forEach(c => {
    html += `<li>
      <strong>${c.numero} - ${c.asignatura}</strong> (Código: ${c.codigo})
      <button onclick="entrarCurso('${c.id}')">Entrar</button>
    </li>`;
  });
  html += "</ul>";
  document.getElementById('listadoCursos').innerHTML = html;
  if (perfil === "maestro") document.getElementById('crearCursoContainer').style.display = "block";
}
window.entrarCurso = function(id) {
  localStorage.setItem('cursoActual', id);
  window.location.href = "curso.html";
};
document.addEventListener("DOMContentLoaded", function() {
  mostrarCursos();
  document.getElementById('foroBtn').style.display = localStorage.getItem('cursoActual') ? 'inline-block' : 'none';
  if (document.getElementById('formCrearCurso')) {
    document.getElementById('formCrearCurso').addEventListener('submit', function(e) {
      e.preventDefault();
      const codigo = document.getElementById('codigo').value.trim();
      const asignatura = document.getElementById('asignatura').value.trim();
      const numero = document.getElementById('numero').value.trim();
      let cursos = obtenerCursos();
      let id = 'cur' + Date.now() + Math.random().toString(36).substr(2, 5);
      cursos.push({id, codigo, asignatura, numero});
      guardarCursos(cursos);
      mostrarCursos();
      document.getElementById('formCrearCurso').reset();
    });
  }
  // Mostrar notas
  const idCurso = localStorage.getItem('cursoActual');
  if (idCurso) {
    let cursos = obtenerCursos();
    const curso = cursos.find(c => c.id === idCurso);
    document.getElementById('foroBtn').href = "foro.html";
    // Notas
    let notas = JSON.parse(localStorage.getItem('notas') || '{}');
    let lista = notas[idCurso] || [];
    let html = `<h3>Notas del curso</h3><table><tr>
      <th>Usuario</th><th>Apellido</th><th>Nombre</th>
      <th>Socioemocional</th><th>Cognitivo</th><th>Desempeño</th>
      <th>Examen Final</th><th>Producto</th><th>Autoevaluación</th><th>Nota final</th>
      <th>Acción</th></tr>`;
    lista.forEach((est, idx) => {
      let notaFinal = (
        parseFloat(est.socioemocional) + parseFloat(est.cognitivo) + parseFloat(est.desempeno) +
        parseFloat(est.examenFinal) + parseFloat(est.producto) + parseFloat(est.autoevaluacion)
      ) / 6;
      html += `<tr>
        <td>${est.usuario}</td>
        <td>${est.apellido}</td>
        <td>${est.nombre}</td>
        <td>${est.socioemocional}</td>
        <td>${est.cognitivo}</td>
        <td>${est.desempeno}</td>
        <td>${est.examenFinal}</td>
        <td>${est.producto}</td>
        <td>${est.autoevaluacion}</td>
        <td>${notaFinal.toFixed(1)}</td>
        <td><button onclick="eliminarEstudiante(${idx})">Eliminar</button></td>
      </tr>`;
    });
    html += `</table>`;
    document.getElementById('notasContainer').innerHTML = html;
  }
});
window.eliminarEstudiante = function(idx) {
  const idCurso = localStorage.getItem('cursoActual');
  let notas = JSON.parse(localStorage.getItem('notas') || '{}');
  let lista = notas[idCurso] || [];
  lista.splice(idx, 1);
  notas[idCurso] = lista;
  localStorage.setItem('notas', JSON.stringify(notas));
  location.reload();
};
// Agregar estudiante a notas (solo maestro, ejemplo básico)
function agregarEstudianteNota(est) {
  const idCurso = localStorage.getItem('cursoActual');
  let notas = JSON.parse(localStorage.getItem('notas') || '{}');
  let lista = notas[idCurso] || [];
  lista.push(est);
  notas[idCurso] = lista;
  localStorage.setItem('notas', JSON.stringify(notas));
}