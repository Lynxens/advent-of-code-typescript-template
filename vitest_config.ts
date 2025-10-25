import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    // This ensures Vitest's watcher will re-run tests when these files change
    include: [
      'src/index.spec.ts',
      'src/days/**/*.ts',
    ],
  },
});
