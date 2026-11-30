import react from '@vitejs/plugin-react'
import { defineConfig } from 'electron-vite'
import { fileURLToPath } from 'node:url'

const rendererRoot = fileURLToPath(new URL('./src/renderer/src', import.meta.url))

export default defineConfig({
    main: {},
    preload: {},
    renderer: {
        plugins: [react()],
        resolve: {
            alias: {
                '@': rendererRoot
            }
        }
    }
})
