const { DatabaseSync } = require('node:sqlite');

function openDb(file = ':memory:') {
  const db = new DatabaseSync(file);
  db.exec('PRAGMA busy_timeout=3000; CREATE TABLE IF NOT EXISTS tareas (id INTEGER PRIMARY KEY AUTOINCREMENT, titulo TEXT NOT NULL, completada INTEGER NOT NULL DEFAULT 0)');
  const task = row => ({ ...row, completada: Boolean(row.completada) });
  const one = db.prepare('SELECT * FROM tareas WHERE id=?');
  return {
    check: () => db.prepare('SELECT COUNT(*) AS n FROM tareas').get().n,
    list: () => db.prepare('SELECT * FROM tareas ORDER BY id').all().map(task),
    add: titulo => task(one.get(db.prepare('INSERT INTO tareas(titulo) VALUES (?)').run(titulo).lastInsertRowid)),
    toggle: id => {
      const row = db.prepare('UPDATE tareas SET completada=1-completada WHERE id=? RETURNING *').get(id);
      return row ? task(row) : null;
    },
    remove: id => db.prepare('DELETE FROM tareas WHERE id=?').run(id).changes > 0,
    close: () => db.close()
  };
}

function cleanTitle(value) {
  const title = typeof value === 'string' ? value.trim() : '';
  return title && title.length <= 120 ? title : null;
}

module.exports = { openDb, cleanTitle };
