import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        environment: 'jsdom',
        setupFiles: ['./src/test/setup.tsx'],
        exclude: [
            '**/node_modules/**',
            '**/dist/**',
            '**/coverage/**',
            '**/tests/e2e/**',
            '**/agent-skills-installer/**',
        ],
        coverage: {
            provider: 'v8',
            reporter: ['text', 'json', 'html'],
            thresholds: {
                lines: 70,
                functions: 70,
                branches: 60,
                statements: 70,
            },
        },
    },
});
