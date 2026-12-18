import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  build: {
    rolldownOptions: { input: ['index.html', 'src/components.html'] }
  },
  plugins: [
    {
      name: 'components-css',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          // En Vite usamos el original para actualizar los estilos en directo.
          return html.replace('href="index.compiled.css"', 'href="./index.css"')
        }
      }
    },
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
