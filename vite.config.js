import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// If you deploy to https://Justolivr.github.io/<repo-name>/ (a project site),
// set base to '/<repo-name>/'.
// If you deploy to https://Justolivr.github.io/ (your user site, repo named
// exactly "Justolivr.github.io"), set base to '/'.
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
})
