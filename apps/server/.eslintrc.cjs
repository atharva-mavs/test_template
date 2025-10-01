module.exports = {
  extends: ['@mavsai-ai/eslint-config'],
  parserOptions: {
    project: './tsconfig.json',
    tsconfigRootDir: __dirname,
  },
  overrides: [
    {
      files: ['**/*.spec.ts', '**/*.e2e-spec.ts'],
      env: {
        jest: true, // enables jest globals
      },
    },
  ],

  rules: {
    // Add any NestJS-specific rules here
  },
};
