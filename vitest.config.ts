import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

// юнит-тесты логики клиента без эмулятора и браузера: npm test
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
});
