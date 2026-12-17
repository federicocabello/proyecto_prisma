import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

import { SEO, datosSeo } from './src/seo.js'

const escapar = (texto) =>
  texto.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Escribe título, descripción, vista previa y canonical de una ruta en el HTML compilado.
function htmlParaRuta(html, ruta) {
  const d = datosSeo(ruta)
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapar(d.title)}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${escapar(d.description)}" />`)
    .replace(/<meta\s+property="og:title"[\s\S]*?\/>/, `<meta property="og:title" content="${escapar(d.ogTitle)}" />`)
    .replace(/<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${escapar(d.ogDescription)}" />`)
    .replace(/<meta\s+property="og:url"[\s\S]*?\/>/, `<meta property="og:url" content="${d.url}" />\n  <link rel="canonical" href="${d.url}" />`)
}

// Después de compilar: una página por demo (dist/demo/taller.html, etc.).
// El .htaccess sirve /demo/taller con ese archivo; las demás rutas siguen yendo a index.html.
function paginasPorRuta() {
  let salida = 'dist'
  return {
    name: 'prisma-paginas-por-ruta',
    apply: 'build',
    configResolved(config) {
      salida = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const indice = join(salida, 'index.html')
      const html = readFileSync(indice, 'utf8')
      writeFileSync(indice, htmlParaRuta(html, '/'))
      for (const ruta of Object.keys(SEO)) {
        if (ruta === '/') continue
        const archivo = join(salida, `${ruta.slice(1)}.html`)
        mkdirSync(dirname(archivo), { recursive: true })
        writeFileSync(archivo, htmlParaRuta(html, ruta))
      }
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    paginasPorRuta(),
  ],
})
