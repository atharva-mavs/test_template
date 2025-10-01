// eslint.config.js
const baseConfig = require('@mavsai-ai/eslint-config/strict');

module.exports = [
  ...baseConfig,
  {
    ignores: ['**/dist/**', '**/node_modules/**', '**/.vite/**'],
  },
  {
    files: ['**/main.ts'],
    rules: {
      'no-console': 'off',
    },
  },
];
