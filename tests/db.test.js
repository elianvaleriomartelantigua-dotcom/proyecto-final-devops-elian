const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { openDb, cleanTitle } = require('../src/db');

test.each([['  Hola  ', 'Hola'], ['', null], [15, null], ['a'.repeat(121), null]])('valida título %p', (input, output) => {
  expect(cleanTitle(input)).toBe(output);
});

test('SQLite conserva una tarea al reabrir el archivo', () => {
  const folder = mkdtempSync(join(tmpdir(), 'tareas-'));
  let db = openDb(join(folder, 'tareas.sqlite'));
  try {
    const { id } = db.add('Persistente');
    db.toggle(id);
    db.close();
    db = openDb(join(folder, 'tareas.sqlite'));
    expect(db.list()).toEqual([{ id, titulo: 'Persistente', completada: true }]);
  } finally {
    db.close();
    rmSync(folder, { recursive: true, force: true });
  }
});
