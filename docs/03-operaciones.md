# Manual de operaciones

| Necesidad | Acción |
|---|---|
| Ver estado | `docker compose ps`; abre http://localhost:3000/health |
| Consultar métricas | Abre http://localhost:3000/metrics |
| Ver logs consolidados del entorno | `docker compose logs --no-color app monitor` |
| Seguir alertas | `docker compose logs -f monitor` |
| Detener sin borrar datos | `docker compose down` |
| Actualizar o volver a una versión | Cambia `APP_IMAGE` al SHA deseado, luego `docker compose pull` y `docker compose up -d --wait` |

El monitor consulta cada 10 segundos después de completar la consulta anterior. Registra una alerta cuando no puede consultar salud o métricas y otra cuando detecta nuevos HTTP 5xx. Registra recuperación al restablecerse el servicio. Los avisos quedan en logs JSON; no se envían correos. Las métricas se reinician al reiniciar el proceso; las tareas no. Docker consolida ambas salidas en un único comando con rotación local, y la ejecución de Actions adjunta los logs como artefacto; no hay un agregador remoto permanente.

## Simular una alerta sin cambiar el código
Ejecuta `docker compose stop app`. Espera unos segundos y busca `servicio_no_disponible` en los logs del monitor con `docker compose logs --tail 20 monitor`. Ejecuta `docker compose start app`, espera la siguiente comprobación y busca `servicio_recuperado`. No uses este ejercicio sobre un entorno con usuarios reales.

## Respaldo local
1. Detén la app con `docker compose stop app` para evitar cambios durante la copia.
2. Ejecuta `docker compose cp app:/app/data/tareas.sqlite ./respaldo.sqlite`.
3. Reinicia con `docker compose start app`.
Para restaurar en un entorno de práctica, primero conserva una copia de la base actual, detén la app, reemplaza el archivo de datos con una copia válida (con permisos de escritura para el usuario `node`) y verifica el listado tras iniciar. Nunca ejecutes `docker compose down -v` en tu entorno local si quieres conservar los datos. El workflow lo usa solo para limpiar su propio volumen temporal.

Esta app académica no tiene autenticación. Mantén el puerto limitado a tu PC y usa datos ficticios.
