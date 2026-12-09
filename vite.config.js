import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
//
// The site is deployed as a GitHub Pages *project* site, so production assets
// and routes live under `/kitujaba/`. Development keeps serving from `/` so the
// local URL stays http://127.0.0.1:5173/.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/kitujaba/' : '/',
}))
