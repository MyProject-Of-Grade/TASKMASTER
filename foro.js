const idCurso = localStorage.getItem('cursoActual');
let cursos = JSON.parse(localStorage.getItem('cursos') || '[]');
const curso = cursos.find(c => c.id === idCurso);
document.getElementById('cursoTitulo').textContent = `Foro de ${curso.numero} - ${curso.asignatura} (Código: ${curso.codigo})`;

function cargarForo() {
  let foros = JSON.parse(localStorage.getItem('foros') || '{}');
  let mensajes = foros[idCurso] || [];
  const contenedor = document.getElementById('foroMensajes');
  if (mensajes.length === 0) {
    contenedor.innerHTML = "<p>No hay mensajes en el foro.</p>";
    return;
  }
  let html = "<ul class='foro-lista'>";
  mensajes.forEach(msg => {
    html += mensajeHTML(msg, false);
  });
  html += "</ul>";
  contenedor.innerHTML = html;
}
function mensajeHTML(msg, esRespuesta) {
  let usuario = localStorage.getItem('usuario');
  let puedeEliminar = msg.autor === usuario;
  let fecha = new Date(msg.fecha).toLocaleString();
  let html = `
    <li class="foro-mensaje${esRespuesta ? ' foro-respuesta' : ''}">
      <strong>${msg.autor} (${msg.perfil})</strong> <span class="fecha">${fecha}</span><br>
      <span>${msg.texto}</span>
      <div class="foro-acciones">
        <button onclick="mostrarFormRespuesta('${msg.id}')">Responder</button>
        ${puedeEliminar ? `<button onclick="eliminarMensaje('${msg.id}',${esRespuesta},'${msg.padre}')">Eliminar</button>` : ''}
      </div>
      <div id="formRespuesta-${msg.id}" class="form-respuesta" style="display:none;">
        <textarea id="respuestaTexto-${msg.id}" placeholder="Escribe tu respuesta..."></textarea>
        <button onclick="enviarRespuesta('${msg.id}')">Enviar</button>
        <button onclick="cerrarFormRespuesta('${msg.id}')">Cancelar</button>
      </div>
      ${msg.respuestas && msg.respuestas.length > 0 ? `
        <ul class='foro-lista'>
          ${msg.respuestas.map(r => mensajeHTML(r, true)).join('')}
        </ul>
      ` : ''}
    </li>
  `;
  return html;
}
window.mostrarFormRespuesta = function(id) {
  document.getElementById(`formRespuesta-${id}`).style.display = 'block';
};
window.cerrarFormRespuesta = function(id) {
  document.getElementById(`formRespuesta-${id}`).style.display = 'none';
};
window.enviarRespuesta = function(idPadre) {
  let texto = document.getElementById(`respuestaTexto-${idPadre}`).value.trim();
  if (!texto) return alert('La respuesta no puede estar vacía.');
  let usuario = localStorage.getItem('usuario');
  let perfil = localStorage.getItem('perfil');
  let foros = JSON.parse(localStorage.getItem('foros') || '{}');
  let mensajes = foros[idCurso] || [];
  let padre = mensajes.find(m => m.id === idPadre);
  if (!padre) {
    // Buscar en respuestas anidadas
    function buscar(mensajes) {
      for (let m of mensajes) {
        if (m.respuestas) {
          let r = m.respuestas.find(r => r.id === idPadre);
          if (r) return r;
          let deeper = buscar(m.respuestas);
          if (deeper) return deeper;
        }
      }
      return null;
    }
    padre = buscar(mensajes);
  }
  if (!padre) return alert('El mensaje original no existe.');
  let respuesta = {
    id: 'r' + Date.now() + Math.random().toString(36).substr(2, 5),
    autor: usuario,
    perfil: perfil,
    texto: texto,
    fecha: new Date().toISOString(),
    respuestas: [],
    padre: idPadre
  };
  padre.respuestas = padre.respuestas || [];
  padre.respuestas.push(respuesta);
  localStorage.setItem('foros', JSON.stringify(foros));
  cargarForo();
};
window.eliminarMensaje = function(id, esRespuesta, padreId) {
  let usuario = localStorage.getItem('usuario');
  let foros = JSON.parse(localStorage.getItem('foros') || '{}');
  let mensajes = foros[idCurso] || [];
  if (!esRespuesta) {
    mensajes = mensajes.filter(m => m.id !== id);
  } else {
    function eliminar(mensajes) {
      for (let m of mensajes) {
        if (m.respuestas) {
          m.respuestas = m.respuestas.filter(r => r.id !== id);
          eliminar(m.respuestas);
        }
      }
    }
    eliminar(mensajes);
  }
  foros[idCurso] = mensajes;
  localStorage.setItem('foros', JSON.stringify(foros));
  cargarForo();
};
document.getElementById('formNuevoMensaje').addEventListener('submit', function(e){
  e.preventDefault();
  let texto = document.getElementById('mensajeNuevo').value.trim();
  if (!texto) return alert('El mensaje no puede estar vacío.');
  let usuario = localStorage.getItem('usuario');
  let perfil = localStorage.getItem('perfil');
  let foros = JSON.parse(localStorage.getItem('foros') || '{}');
  let mensajes = foros[idCurso] || [];
  let nuevo = {
    id: 'm' + Date.now() + Math.random().toString(36).substr(2, 5),
    autor: usuario,
    perfil: perfil,
    texto: texto,
    fecha: new Date().toISOString(),
    respuestas: []
  };
  mensajes.push(nuevo);
  foros[idCurso] = mensajes;
  localStorage.setItem('foros', JSON.stringify(foros));
  document.getElementById('mensajeNuevo').value = '';
  cargarForo();
});
cargarForo();