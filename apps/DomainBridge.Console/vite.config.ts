import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Local development only: forwards console reads to `dotnet run` on src/DomainBridge.Api.
      '/api': 'http://localhost:5080'
    }
  },
  test: {
    environment: 'jsdom'
  }
})
