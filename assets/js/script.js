let tareas = [
  { id: 16, descripcion: 'Hacer mercado',   completado: true  },
  { id: 60, descripcion: 'Estudiar para la prueba', completado: false },
  { id: 24, descripcion: 'Sacar a pasear a Tobby',  completado: false }
];

const el = {
  input:  document.getElementById('tarea'),
  add:    document.getElementById('btnAgregar'),
  total:  document.getElementById('totalCount'),
  done:   document.getElementById('doneCount'),
  tbody:  document.getElementById('taskBody')
};

const escapeHtml = (str) => {
  const d = document.createElement('div');
  d.innerText = String(str);
  return d.innerHTML;
};
const nextId = () => (tareas.length ? Math.max(...tareas.map(t => t.id)) + 1 : 1);

function render() {
  el.tbody.innerHTML = tareas.map(t => {
    const checked = t.completado ? 'checked' : '';
    const textCls = t.completado ? 'text-muted' : '';
    return `
      <tr data-id="${t.id}">
        <td>${t.id}</td>
        <td class="${textCls}">${escapeHtml(t.descripcion)}</td>
        <td class="text-center">
          <input type="checkbox" class="form-check-input js-toggle" ${checked} aria-label="Marcar realizada">
        </td>
        <td class="text-center">
          <button class="btn btn-outline-danger btn-sm rounded-circle icono-borrar js-delete" aria-label="Eliminar">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </td>
      </tr>`;
  }).join('');

  el.total.textContent = tareas.length;
  el.done.textContent  = tareas.filter(t => t.completado).length;
}

function agregarTarea() {                      
  const desc = el.input.value.trim();
  if (!desc) return;
  tareas.push({ id: nextId(), descripcion: desc, completado: false });
  el.input.value = '';
  render();
}

function eliminarTarea(id) {                    
  tareas = tareas.filter(t => t.id !== id);
  render();
}

function toggleTarea(id, done) {                
  const t = tareas.find(t => t.id === id);
  if (t) { t.completado = !!done; render(); }
}

el.add.addEventListener('click', agregarTarea);
el.input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') agregarTarea();
});

el.tbody.addEventListener('click', (e) => {
  const row = e.target.closest('tr');
  if (!row) return;
  const id = Number(row.dataset.id);

  if (e.target.closest('.js-delete')) eliminarTarea(id);
});

el.tbody.addEventListener('change', (e) => {
  if (!e.target.classList.contains('js-toggle')) return;
  const id = Number(e.target.closest('tr').dataset.id);
  toggleTarea(id, e.target.checked);
});

render();