const list = document.querySelector('ul');
const status = document.querySelector('#estado');
const input = document.querySelector('#titulo');

async function api(path = '', options = {}) {
  const res = await fetch('/api/tareas' + path, options);
  if (!res.ok) throw new Error((await res.json()).error);
  return res.status === 204 ? null : res.json();
}

async function render() {
  const tasks = await api();
  list.replaceChildren();
  status.textContent = tasks.length ? '' : 'No hay tareas todavía.';
  for (const task of tasks) {
    const li = document.createElement('li');
    const title = document.createElement('span');
    title.textContent = task.titulo;
    if (task.completada) title.className = 'done';
    li.append(title);
    for (const [label, method] of [[task.completada ? 'Reabrir' : 'Completar', 'PATCH'], ['Eliminar', 'DELETE']]) {
      const button = document.createElement('button');
      button.textContent = label;
      button.setAttribute('aria-label', label + ': ' + task.titulo);
      button.addEventListener('click', async () => {
        button.disabled = true;
        try { await api('/' + task.id, { method }); await render(); }
        catch (error) { status.textContent = error.message; }
        finally { button.disabled = false; }
      });
      li.append(button);
    }
    list.append(li);
  }
}

document.querySelector('form').addEventListener('submit', async event => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button');
  button.disabled = true;
  try {
    await api('', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ titulo: input.value }) });
    input.value = '';
    await render();
  } catch (error) { status.textContent = error.message; }
  finally { button.disabled = false; input.focus(); }
});
render().catch(error => { status.textContent = error.message; });
