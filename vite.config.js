import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration: enables the official React plugin (JSX + fast refresh)
// and serves the app on port 3000 so it works inside sandboxed previews.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: true,
  },
});
