# Pipeline de integración y entrega

| Etapa | Qué verifica o entrega |
|---|---|
| Instalación | `npm ci` instala las versiones exactas del lockfile con Node.js 24. |
| Análisis estático | ESLint detecta variables no declaradas y otros problemas de código. |
| Pruebas | Jest ejecuta pruebas de validación y persistencia; Supertest prueba la API. Se exige 80% de líneas, sentencias y funciones, y 65% de ramas en los módulos cubiertos. |
| Contenedor | Docker construye la imagen; el runner arranca un contenedor y verifica salud y métricas. |
| Distribución | Después de CI, en `main` se publica en GHCR con el SHA completo como etiqueta. Se usa el token temporal de Actions con permiso de paquetes. |
| Despliegue | El runner descarga la imagen publicada, arranca app + monitor con Compose y prueba la web y la creación/consulta de una tarea. Al terminar borra el entorno de validación. |

Los PR hacia `main` no publican. Un push a `main` o una ejecución manual sobre esa rama activa el flujo completo. Los artefactos `cobertura` y `logs-despliegue` sirven de evidencia.

**Alcance:** El despliegue automatizado es un entorno temporal de prueba, no un sitio público permanente. Para la demo se puede ejecutar localmente la misma imagen publicada. GitHub Pages no ejecuta Express ni SQLite.

## Si falla la publicación
- Revisa el primer paso rojo en Actions.
- Si GHCR devuelve 403 y el paquete ya existe, comprueba en su configuración que el repositorio tenga permiso para escribir. Verifica también las políticas de Actions si el repositorio pertenece a una organización.
- Copia la etiqueta exacta generada por el flujo. Los nombres de imagen se convierten a minúsculas. La etiqueta vincula el despliegue con el commit correspondiente.
