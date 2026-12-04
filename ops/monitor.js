const target = process.env.TARGET_URL || 'http://127.0.0.1:3000';
let previousErrors = 0;
let previousUptime = 0;
let lastAlert = '';
const emit = (nivel, evento, extra = {}) => console.log(JSON.stringify({
  fecha: new Date().toISOString(), nivel, evento, ...extra
}));

async function get(route) {
  const response = await fetch(target + route, { signal: AbortSignal.timeout(4000) });
  if (!response.ok) throw new Error(route + ': HTTP ' + response.status);
  return response.json();
}

async function poll() {
  try {
    await get('/health');
    const m = await get('/metrics');
    const restarted = m.segundosActivo < previousUptime || m.errores < previousErrors;
    const newErrors = m.errores - (restarted ? 0 : previousErrors);
    if (lastAlert === 'servicio_no_disponible') emit('info', 'servicio_recuperado');
    if (newErrors > 0) emit('alerta', 'errores_5xx', { nuevos: newErrors });
    emit('info', 'metricas', m);
    lastAlert = '';
    previousErrors = m.errores;
    previousUptime = m.segundosActivo;
  } catch (error) {
    if (!lastAlert) emit('alerta', 'servicio_no_disponible', { detalle: error.message });
    lastAlert = 'servicio_no_disponible';
  } finally {
    setTimeout(poll, 10000);
  }
}

poll();
