import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      external: (id) => {
        // External Rollup native modules và AWS Amplify packages (trừ amplify_outputs.json)
        if (id.includes('@rollup/rollup-linux') || 
            (id.includes('@aws-amplify/') && !id.includes('amplify_outputs.json'))) {
          return true
        }
        return false
      }
    }
  },
  optimizeDeps: {
    exclude: ['@rollup/rollup-linux-x64-gnu']
  }
})
