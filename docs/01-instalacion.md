# Instalación y arranque
1. Descomprime el ZIP. Abre en VS Code la carpeta que contiene `package.json`.
2. En una terminal verifica `node -v` (24.x), `npm -v` y `git --version`.
3. Ejecuta `npm ci`, `npm run lint`, `npm test -- --runInBand` y `npm start`. En Windows, si PowerShell bloquea npm.ps1, usa `npm.cmd` o abre CMD.
4. Abre http://localhost:3000 y crea una tarea; detén con Ctrl+C y vuelve a iniciar para comprobar la persistencia.

## Desde el contenedor
Instala e inicia Docker Desktop, o usa Docker Engine con Compose v2. Detén el servidor iniciado con npm. Ejecuta `docker build -t tareas-devops:local .` y después `docker compose up -d --wait`.
Para utilizar una imagen ya publicada, sustituye los valores por los de **Packages** y el SHA real:
```powershell
$env:APP_IMAGE = 'ghcr.io/tu_usuario/tu_repo:sha_completo'
docker compose pull
docker compose up -d --wait
```
En Bash ejecuta `export APP_IMAGE='ghcr.io/tu_usuario/tu_repo:sha_completo'`. Si el paquete es privado, autentícate en GHCR con acceso de lectura o cambia la visibilidad del paquete público desde GitHub.
