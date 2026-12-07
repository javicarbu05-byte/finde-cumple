// Lista las fotos de public/fotos/ y escribe public/fotos/fotos.json,
// que es lo que lee la galería del hotel. Se ejecuta solo antes de cada deploy.
// Orden: alfabético (nombra las fotos 01-..., 02-... para elegir el orden).
// El texto alternativo sale del nombre: "02-terraza-desayuno.jpg" -> "Terraza desayuno".
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'public', 'fotos');
const ext = /\.(jpe?g|png|webp|avif|gif)$/i;

const fotos = (fs.existsSync(dir) ? fs.readdirSync(dir) : [])
  .filter((f) => ext.test(f) && !f.startsWith('.'))
  .sort((a, b) => a.localeCompare(b, 'es', { numeric: true }))
  .map((src) => {
    const t = src.replace(ext, '').replace(/^[\d\s._-]+/, '').replace(/[-_]+/g, ' ').trim();
    return { src, alt: t ? t[0].toUpperCase() + t.slice(1) : "Château d'Ortaffa" };
  });

fs.writeFileSync(path.join(dir, 'fotos.json'), JSON.stringify(fotos, null, 2) + '\n');
console.log(`fotos.json: ${fotos.length} foto(s)`);
