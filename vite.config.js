import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { profilePlugin } from './scripts/profile-plugin.js'
import { profile } from './src/data/profile.js'

const innerInputs = Object.fromEntries(
  Object.values(profile.pages).map((page) => [
    page.id,
    fileURLToPath(new URL(`./${page.html}`, import.meta.url)),
  ]),
)

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    appType: 'mpa',
    plugins: [react(), tailwindcss(), profilePlugin({ goatcounterEnv: env.VITE_GOATCOUNTER_CODE })],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: fileURLToPath(new URL('./index.html', import.meta.url)),
          about: fileURLToPath(new URL('./about.html', import.meta.url)),
          notFound: fileURLToPath(new URL('./404.html', import.meta.url)),
          ...innerInputs,
        },
      },
    },
  }
})
