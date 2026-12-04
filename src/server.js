const { mkdirSync } = require('node:fs');
const { dirname, resolve } = require('node:path');
const { openDb } = require('./db');
const { createApp } = require('./app');
const file = resolve(process.env.DB_PATH || 'data/tareas.sqlite');
mkdirSync(dirname(file), { recursive: true });
const db = openDb(file);
const port = Number(process.env.PORT || 3000);
const server = createApp(db).listen(port, () => console.log(JSON.stringify({ evento: 'inicio', puerto: port })));
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close(() => db.close()));
}
