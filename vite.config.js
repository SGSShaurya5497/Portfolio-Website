import { vitePlugin as remix } from '@remix-run/dev';
import { defineConfig } from 'vite';
import { vercelPreset } from '@vercel/remix/vite';
import jsconfigPaths from 'vite-jsconfig-paths';

export default defineConfig({
  build: {
    assetsInlineLimit: 1024,
    chunkSizeWarningLimit: 1000,
  },
  server: {
    port: 7777,
  },
  plugins: [
    remix({
      presets: [vercelPreset()],
      routes(defineRoutes) {
        return defineRoutes(route => {
          route('/', 'routes/home/route.js', { index: true });
        });
      },
    }),
    jsconfigPaths(),
  ],
});
