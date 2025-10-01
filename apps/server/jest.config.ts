import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest/presets/default-esm', // 👈 ESM-aware preset
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.ts'],

  transform: {
    '^.+\\.ts$': ['ts-jest', { useESM: true }],
  },

  // Fixes imports with explicit .js in TS files
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
};

export default config;
