import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The viewer is deployed in its own directory; its assets stay beside it.
export default defineConfig({ base: './', plugins: [react()] })
