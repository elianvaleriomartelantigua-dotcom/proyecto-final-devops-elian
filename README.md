# Tareas DevOps | Proyecto final individual

**Estudiante:** Elian Valerio Marte Lantigua · **Matrícula:** 20240089  
**Institución:** ITLA · **Asignatura:** Electiva 1 · **Profesor:** Michael Grullón

Aplicación para agregar, listar, completar, reabrir y eliminar tareas. Extiende la plantilla oficial de Express con SQLite, pruebas unitarias y de integración, publicación en GHCR y monitoreo. El frontend y la API se sirven desde el mismo contenedor.

## Arranque rápido

Instala Node.js 24 LTS y Git. Abre una terminal en la carpeta donde está `package.json`:

```bash
npm ci
npm run lint
npm test -- --runInBand
npm start
```

Abre http://localhost:3000. Las tareas se guardan en `data/tareas.sqlite`. Puedes configurar `PORT` y `DB_PATH`.

## Docker y monitor

Con Docker Desktop iniciado:

```bash
docker build -t tareas-devops:local .
docker compose up -d --wait
docker compose logs -f app monitor
```

No ejecutes esta opción al mismo tiempo que `npm start` en el puerto 3000. Docker Compose guarda SQLite en el volumen `datos`. La aplicación queda accesible solo desde tu PC.

## Publicación en GitHub

Crea un repositorio **público y vacío** llamado, por ejemplo, `proyecto-final-devops-elian`. En la carpeta del proyecto:

```bash
git init -b main
git add .
git commit -m "Proyecto final individual DevOps"
git remote add origin https://github.com/TU_USUARIO/proyecto-final-devops-elian.git
git push -u origin main
```

Cambia `TU_USUARIO` por tu usuario. Si Git solicita identificación, configura `git config user.name` y `git config user.email` en el repositorio y repite el commit. En **Actions** verifica la ejecución. En **Packages** abre la imagen y cambia su visibilidad a pública si quieres descargarla sin autenticarte. No es necesario configurar GitHub Pages, Azure ni un token personal para que el workflow publique desde el repo.

## Arquitectura y API

```text
Navegador ── HTTP ── Express ── SQLite (archivo / volumen)
                        │
                        ├── /health y /metrics ── Monitor ── Alertas JSON
                        └── Logs JSON de la app ──────────── Docker Compose
```

| Método | Ruta | Resultado esperado |
|---|---|---|
| GET | /api/tareas | 200 y lista de tareas |
| POST | /api/tareas | 201 con la tarea; recibe `{"titulo":"Ejemplo"}` |
| PATCH | /api/tareas/:id | 200 y alterna el estado |
| DELETE | /api/tareas/:id | 204 sin cuerpo |
| GET | /health | 200 cuando se puede consultar SQLite |
| GET | /metrics | 200 y contadores acumulados, tareas y tiempo activo |

La API devuelve 400 ante un título inválido, 404 si no existe la tarea y 500 ante un error interno. Usa consultas parametrizadas y el frontend inserta títulos como texto, no como HTML.

## Entregables

- [Instalación](docs/01-instalacion.md)
- [Pipeline y arquitectura de entrega](docs/02-pipeline.md)
- [Manual de operaciones](docs/03-operaciones.md)
- [Guion de demo, evidencias y lecciones](docs/04-demo.md)
- [Presentación](docs/Presentacion.html): ábrela directamente en el navegador.
- [Presentación en PDF](docs/Presentacion.pdf): una diapositiva por página.
- [README original de la plantilla oficial](README-PLANTILLA.md): referencia histórica, no instrucciones de este proyecto.
