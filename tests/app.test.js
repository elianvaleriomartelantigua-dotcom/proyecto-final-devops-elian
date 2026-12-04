const request = require('supertest');
const { createApp } = require('../src/app');

describe('API de tareas', () => {
  let app;
  test("rechaza JSON inválido y mide un error interno controlado", async () => {
    await request(app).post("/api/tareas").type("json").send("{").expect(400);
    const check = app.locals.db.check;
    app.locals.db.check = () => { throw new Error("fallo simulado"); };
    await request(app).get("/health").expect(500);
    app.locals.db.check = check;
    const r = await request(app).get("/metrics").expect(200);
    expect(r.body.errores).toBe(1);
  });
  afterEach(() => app.locals.db.close());
  beforeEach(() => { app = createApp(); });

  test('GET /health responde ok', async () => {
    const r = await request(app).get('/health');
    expect(r.status).toBe(200);
    expect(r.body.estado).toBe('ok');
  });

  test('POST /api/tareas crea una tarea', async () => {
    const r = await request(app).post('/api/tareas').send({ titulo: 'Configurar pipeline' });
    expect(r.status).toBe(201);
    expect(r.body).toMatchObject({ id: 1, titulo: 'Configurar pipeline', completada: false });
  });

  test('POST /api/tareas sin título devuelve 400', async () => {
    const r = await request(app).post('/api/tareas').send({});
    expect(r.status).toBe(400);
  });

  test('PATCH /api/tareas/:id alterna completada', async () => {
    await request(app).post('/api/tareas').send({ titulo: 'Escribir pruebas' });
    const r = await request(app).patch('/api/tareas/1');
    expect(r.body.completada).toBe(true);
  });

  test('PATCH de una tarea inexistente devuelve 404', async () => {
    const r = await request(app).patch('/api/tareas/99');
    expect(r.status).toBe(404);
  });

  test('GET /metrics cuenta solicitudes y tareas', async () => {
    await request(app).post('/api/tareas').send({ titulo: 'Medir' });
    const r = await request(app).get('/metrics');
    expect(r.body.tareas).toBe(1);
    expect(r.body.solicitudes).toBeGreaterThanOrEqual(2);
  });
});

test('eliminar conserva identificadores únicos', async () => {
  const app = createApp();
  try {
    await request(app).post('/api/tareas').send({ titulo: 'Una' }).expect(201);
    await request(app).delete('/api/tareas/1').expect(204);
    await request(app).delete('/api/tareas/1').expect(404);
    const r = await request(app).post('/api/tareas').send({ titulo: 'Otra' }).expect(201);
    expect(r.body.id).toBe(2);
    const list = await request(app).get('/api/tareas').expect(200);
    expect(list.body).toEqual([r.body]);
  } finally { app.locals.db.close(); }
});
