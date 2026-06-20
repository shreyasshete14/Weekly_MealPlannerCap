import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   server: {
//     proxy: {
//       '/api': {
//         target: 'http://192.168.1.92:3005',
//         changeOrigin: true,
//         secure: false,
//         rewrite: (path) => path.replace(/^\/api/, '/api')
//       }
//     }
//   }
// })



export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Allow access from any local IP
    port: 5173,      // Optional: specify port or use default
    proxy: {
      '/api': {
        target: 'http://192.168.41.133:5000',
        changeOrigin: true,
        secure: false,
      },
      '/external-api': {
        target: 'http://192.168.1.92:3005',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/external-api/, '/api'),
      }
    }
  }
});