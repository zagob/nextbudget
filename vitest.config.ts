import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.tsx'],
    globals: true,
    css: true,
    coverage: {
      provider: 'v8',
      reportsDirectory: './coverage',
      reporter: ['text', 'html']
    }
  },
  esbuild: {
    jsx: "automatic",
    jsxDev: true,
    jsxImportSource: "react"
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
});