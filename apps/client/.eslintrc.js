module.exports = {
  extends: ['@mavsai-ai/eslint-config'],
  parserOptions: {
    project: './tsconfig.json',
    tsconfigRootDir: __dirname,
  },
  rules: {
    // Add any React-specific rules here
  },
};
