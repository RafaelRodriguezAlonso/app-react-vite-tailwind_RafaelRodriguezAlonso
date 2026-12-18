import { build } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { writeFile } from 'node:fs/promises'

// Copia para abrir components.html sin el servidor de Vite.
const result = await build({
  configFile: false,
  base: './',
  plugins: [tailwindcss()],
  build: {
    write: false,
    assetsInlineLimit: 0,
    rolldownOptions: {
      input: 'src/index.css',
      output: {
        assetFileNames: asset => asset.names[0].endsWith('.css')
          ? 'index.compiled.css'
          : 'assets/fonts/[name][extname]'
      }
    }
  }
})
const css = result.output.find(file => file.fileName === 'index.compiled.css')
await writeFile('src/index.compiled.css', css.source)
