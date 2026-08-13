import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'


export default defineConfig({
  plugins: [tailwindcss()],
  server: {
    host: true,  
    port: 5181,       
    allowedHosts: ['royal-makhana.com']
  },
  preview: {            
    host: true,
    port: 5181,
    allowedHosts: ['royal-makhana.com'] 
  }
})