import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
// `npm run build` — обычная сборка для хостинга; `npm run build:single` — всё в одном HTML для предпросмотра.
export default defineConfig(({ mode }) => ({ base: './', plugins: [react(), mode === 'single' && viteSingleFile()], build: { outDir: mode === 'single' ? 'dist-single' : 'dist' } }))
