// API de tareas con SQLite, logs estructurados y métricas.
const express = require('express');
const path = require('path');

const { openDb, cleanTitle } = require('./db');

function createApp(db = openDb()) {
  const app = express();
  app.locals.db = db;
  const metricas = { solicitudes: 0, errores: 0, inicio: Date.now() };

  // Registro (log) simple de cada solicitud: base para el monitoreo.
  app.use((req, res, next) => {
    metricas.solicitudes++;
    const t0 = Date.now();
    res.on('finish', () => {
      if (res.statusCode >= 500) metricas.errores++;
      if (process.env.NODE_ENV !== 'test') console.log(JSON.stringify({ nivel: 'info', metodo: req.method, ruta: req.path, estado: res.statusCode, ms: Date.now() - t0 }));
    });
    next();
  });

  app.use(express.json({ limit: '8kb' }));
  app.use(express.static(path.join(__dirname, '..', 'public')));
  app.get('/health', (req, res) => { db.check(); res.json({ estado: 'ok' }); });

  app.get('/metrics', (req, res) => res.json({
    solicitudes: metricas.solicitudes,
    errores: metricas.errores,
    tareas: db.check(),
    segundosActivo: Math.round((Date.now() - metricas.inicio) / 1000)
  }));

  app.get('/api/tareas', (req, res) => res.json(db.list()));

  app.post('/api/tareas', (req, res) => {
    const titulo = cleanTitle(req.body?.titulo);
    if (!titulo) return res.status(400).json({ error: 'Escribe un título de 1 a 120 caracteres' });
    res.status(201).json(db.add(titulo));
  });

  app.patch('/api/tareas/:id', (req, res) => {
    const tarea = db.toggle(Number(req.params.id));
    if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
    res.json(tarea);
  });

  app.delete('/api/tareas/:id', (req, res) => {
    if (!db.remove(Number(req.params.id))) return res.status(404).json({ error: 'Tarea no encontrada' });
    res.sendStatus(204);
  });

  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status === 400 || err.status === 413 ? err.status : 500;
    res.status(status).json({ error: status === 500 ? 'Error interno' : 'JSON inválido o demasiado grande' });
  });

  return app;
}

module.exports = { createApp };
