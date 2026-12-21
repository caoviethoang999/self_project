import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: { include: ['scripts/check-links.test.ts'], environment: 'node' },
});
