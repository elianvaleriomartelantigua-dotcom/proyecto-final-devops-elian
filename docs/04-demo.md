# Guion para la exposición individual

**Duración sugerida: 5–7 minutos.**

1. **Objetivo (40 s):** presentar la lista de tareas y los cambios sobre la plantilla oficial.
2. **Aplicación (90 s):** crear y completar una tarea, ejecutar `docker compose restart app` y mostrar que la tarea sigue completa. Crear otra para luego eliminarla.
3. **Pipeline (90 s):** mostrar el commit en GitHub, los dos trabajos de Actions, los resultados de Jest y la etiqueta de GHCR. Explicar por qué el despliegue del runner no se convierte en una URL pública.
4. **Monitoreo (90 s):** abrir `/metrics`, mostrar los logs, detener la app en local, esperar la alerta y volver a iniciarla.
5. **Cierre (30 s):** resumir qué valida el flujo y qué añadirías para un servicio estable.

## Evidencias para la entrega
- URL real del repositorio público y enlace al run completado.
- Captura original de la app con tareas guardadas.
- Captura de Actions, página del paquete GHCR y salida de la alerta.
- No hay capturas simuladas. Tómalas después de ejecutar tu copia.

## Preguntas posibles
- **¿Por qué SQLite?** Un archivo permite demostrar persistencia sin administrar un servidor de base de datos. El volumen separa esos datos del ciclo de vida del contenedor.
- **¿Qué pasa si falla Jest?** El job CI falla; el job que publica y despliega no se ejecuta.
- **¿Cómo relacionas la imagen y el código?** La etiqueta contiene el SHA completo del commit.
- **¿Por qué no Pages?** El frontend usa un backend dinámico que Pages no ejecuta.

## Lecciones aprendidas
Una prueba HTTP exitosa no demuestra persistencia: se necesita cerrar y reabrir la base o reiniciar la app. Un contenedor iniciado puede no estar listo: por eso el pipeline comprueba `/health`. Guardar logs y demostrar una alerta son tareas distintas: la demo prueba una caída y su recuperación.
