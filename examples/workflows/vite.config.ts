import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
  root: path('../'),
  base: './',
  appType: 'mpa',
  esbuild: {jsx: 'automatic'},
  resolve: {alias: {
    '/order-workflow-angular-entry.js': path('../../dist/order-workflow-angular-compiled/examples/workflows/angular/main.js'),
  }},
  build: {
    outDir: path('../../dist/order-workflow'),
    emptyOutDir: true,
    rollupOptions: {input: ['angular', 'react', 'vue'].map(adapter => path(`./${adapter}/index.html`))},
  },
});
