# Hola DevOps

Aplicación web "Hola Mundo" (Node.js + Express) con CI/CD en GitHub Actions.

## Ejecutar localmente
    npm ci
    npm test
    npm start      # http://localhost:3000

## Con Docker
    docker build -t hola-devops .
    docker run -p 3000:3000 hola-devops

## Pipeline
Al hacer push a main: instala dependencias, ejecuta la prueba, sube la imagen a Docker Hub y despliega en Render.
