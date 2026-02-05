import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Base path for GitHub Pages
  // Change 'hunter-portfolio' to your actual repository name if different
  // For GitHub Pages: https://github.com/yourusername/your-repo
  // Set base to: /your-repo-name/
  base: '/hunter-portfolio/',
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/tests/setup.js',
  },
})