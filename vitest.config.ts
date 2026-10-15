import { coverageThreshold } from './scripts/coverage-policy'
import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

const minimumCoverage = coverageThreshold(process.env)

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify('0.0.0-test'),
  },
  plugins: [vue()],
  resolve: {
              alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url)),
                '@app': path.resolve(__dirname, './src/app'),
                '@modules': path.resolve(__dirname, './src/modules'),
                '@shared': path.resolve(__dirname, './src/shared'),
                '@design-system': path.resolve(__dirname, './src/design-system'),
                '@layouts': path.resolve(__dirname, './src/layouts'),
                '@plugins': path.resolve(__dirname, './src/plugins'),
                '@themes': path.resolve(__dirname, './src/design-system/themes'),
                '@assets': path.resolve(__dirname, './src/assets'),
                '@styles': path.resolve(__dirname, './src/styles'),
                '@locales': fileURLToPath(new URL('./src/locales', import.meta.url)),
                '@louvorja/shared': path.resolve(__dirname, '../packages/shared/dist'),
                '@louvorja/shared/types': path.resolve(__dirname, '../packages/shared/dist/types'),
                '@louvorja/shared/services': path.resolve(__dirname, '../packages/shared/dist/services'),
              },
            },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.test.ts', 'e2e/helpers/__tests__/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'text-summary', 'lcov'],
      thresholds: {
        lines: minimumCoverage,
        functions: minimumCoverage,
        statements: minimumCoverage,
        branches: minimumCoverage,
      },
      include: ['src/shared/**/*.ts'],
    },
  },
})
