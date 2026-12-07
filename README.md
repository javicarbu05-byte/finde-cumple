# Escapada a Ortaffa

Web estática del viaje (12–14 de febrero de 2027): juego para desbloquear el destino y el planning del fin de semana.
Se publica en Firebase Hosting: **https://escapada-ortaffa.web.app**

## Estructura

```
public/
  index.html        la web
  404.html          página de error
  fotos/            fotos del hotel (galería)
scripts/
  generar-fotos-json.js   crea public/fotos/fotos.json antes de cada deploy
.github/workflows/
  firebase-hosting-merge.yml   deploy automático en cada push a main
firebase.json, .firebaserc     configuración de Firebase Hosting (carpeta public, sin reescrituras SPA)
qr-escapada-ortaffa.png        QR con la URL de la web
```

## Añadir fotos del hotel

1. Copia las fotos (jpg, png, webp o avif) en `public/fotos/`.
2. Ponles nombre con número delante para elegir el orden: `01-fachada.jpg`, `02-terraza-desayuno.jpg`…
   El texto alternativo sale del nombre ("Terraza desayuno").
3. Mejor que pesen menos de ~500 KB cada una (unos 1600 px de ancho).
4. Haz push a `main`: el GitHub Action genera la lista y despliega.

Sin fotos, la sección del hotel muestra la ilustración.

## Deploy manual

```bash
firebase deploy --only hosting
```
